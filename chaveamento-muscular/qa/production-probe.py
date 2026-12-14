"""Probe restrito e reproduzível: configuração pública e negativas de permissão.

Cria uma identidade anônima técnica e apaga somente essa identidade no finally.
Não lê salas. A única tentativa de criação usa precondição de inexistência e
metadados iguais aos da aplicação; se for aceita inesperadamente, apaga esse documento.
Tokens não são gravados nem impressos. Não altera regras ou configurações.
"""
import datetime
import json
import pathlib
import re
import secrets
import urllib.error
import urllib.parse
import urllib.request

BASE = pathlib.Path(__file__).resolve().parent
REPO = BASE.parents[1]
source = (REPO / 'chaveamento-muscular/network.js').read_text()
API_KEY = re.search(r"apiKey:\s*'([^']+)'", source).group(1)
PROJECT = re.search(r"projectId:\s*'([^']+)'", source).group(1)
if PROJECT != 'deriva-32857':
    raise RuntimeError('Projeto fora do escopo autorizado.')

def request(method, url, body=None, token=None):
    headers = {'Content-Type': 'application/json'}
    if token:
        headers['Authorization'] = 'Bearer ' + token
    req = urllib.request.Request(url, data=None if body is None else json.dumps(body).encode(), method=method, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=25) as response:
            data = response.read()
            return response.status, json.loads(data) if data else {}
    except urllib.error.HTTPError as exc:
        data = exc.read()
        try:
            result = json.loads(data)
        except Exception:
            result = {}
        return exc.code, result

auth_base = 'https://identitytoolkit.googleapis.com/v1/'
auth_key = '?key=' + urllib.parse.quote(API_KEY)
firestore = 'https://firestore.googleapis.com/v1/projects/' + PROJECT + '/databases/(default)/documents/'
report = {
    'project': PROJECT,
    'executed_at_utc': datetime.datetime.now(datetime.timezone.utc).isoformat(),
    'scope': 'Production public configuration and negative authorization; no existing rooms read; no rules or config mutations.',
    'checks': [],
    'cleanup': {'temporary_identity_deleted': None, 'unexpected_test_room_deleted': None},
}
token = None
temporary_uid = None
created_room = None

try:
    status, data = request('GET', auth_base + 'projects' + auth_key)
    target_authorized = 'lab-ra.dragongames.dev.br' in data.get('authorizedDomains', [])
    report['checks'].append({'name':'Lab-RA domain in Authentication authorizedDomains', 'http_status':status, 'passed':status == 200 and target_authorized, 'domain':'lab-ra.dragongames.dev.br', 'authorized':target_authorized})

    status, data = request('POST', auth_base + 'accounts:signUp' + auth_key, {'returnSecureToken':True})
    token = data.get('idToken')
    temporary_uid = data.get('localId')
    report['checks'].append({'name':'Anonymous technical authentication enabled', 'http_status':status, 'passed':status == 200 and bool(token) and bool(temporary_uid)})
    if not token or not temporary_uid:
        raise RuntimeError('Não foi possível criar identidade técnica anônima; provas autenticadas não executadas.')

    status, data = request('GET', firestore + 'config/mestres', token=token)
    code = data.get('error', {}).get('status')
    report['checks'].append({'name':'Anonymous cannot read teacher authorization list', 'http_status':status, 'error_code':code, 'passed':status == 403 and code == 'PERMISSION_DENIED'})

    probe_code = 'Q' + ''.join(secrets.choice('ABCDEFGHJKLMNPQRSTUVWXYZ23456789') for _ in range(4))
    room_path = 'salas/' + probe_code
    # Mesma estrutura de metadados da criação real, incluindo serverTimestamp.
    # A negativa não depende de um campo desconhecido ou jogo inexistente.
    payload = {'writes':[{
        'update':{'name':'projects/' + PROJECT + '/databases/(default)/documents/' + room_path,
                  'fields':{'jogo':{'stringValue':'chaveamento-muscular'}, 'dono':{'stringValue':temporary_uid}}},
        'updateTransforms':[{'fieldPath':'em','setToServerValue':'REQUEST_TIME'}],
        'currentDocument':{'exists':False},
    }]}
    status, data = request('POST', firestore.rstrip('/') + ':commit', payload, token=token)
    code = data.get('error', {}).get('status')
    report['checks'].append({'name':'Anonymous cannot create a new room', 'http_status':status, 'error_code':code, 'passed':status == 403 and code == 'PERMISSION_DENIED', 'precondition':'exists=false', 'payload':'Same metadata as production create: jogo, dono, em=REQUEST_TIME'})
    if status in (200, 201):
        created_room = room_path
        report['unexpected_creation'] = True
except Exception as exc:
    report['probe_error'] = type(exc).__name__ + ': ' + str(exc)
finally:
    if token and created_room:
        status, data = request('DELETE', firestore + created_room, token=token)
        report['cleanup']['unexpected_test_room_deleted'] = status in (200, 204)
        report['cleanup']['room_delete_http_status'] = status
        if status not in (200,204):
            report['cleanup']['room_needing_cleanup'] = created_room
    if token:
        status, data = request('POST', auth_base + 'accounts:delete' + auth_key, {'idToken':token})
        report['cleanup']['temporary_identity_deleted'] = status == 200
        report['cleanup']['identity_delete_http_status'] = status
    token = None
    temporary_uid = None
    report['passed'] = sum(1 for check in report['checks'] if check['passed'])
    report['total'] = len(report['checks'])
    (BASE / 'production-probe-report.json').write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n')
    print(json.dumps(report, ensure_ascii=False))
