# Sistemas em Corrida

Experiência didática de Fisiologia do Exercício. Oito grupos regulam os sistemas de um mesmo atleta e escolhem uma meta coletiva. A Mesa coordena a sala. O telão 16:9 mostra o percurso, as condições ambientais e o consumo de oxigênio; no celular, cada grupo acompanha e regula seu sistema.

## Abrir uma sessão

1. Para conhecer o jogo sem abrir uma sala, escolha um **ensaio neste aparelho**. Confira a interface da Mesa, do telão ou de um dos oito grupos, sem precisar de conta.
2. Para jogar em turma, o professor escolhe **Abrir sala** e entra com uma conta Google autorizada. Os oito grupos e o telão usam o mesmo código. Cada grupo assume um sistema.
3. Os grupos votam na distância e na velocidade-alvo. A Mesa confirma a meta: pluralidade para a distância e mediana das velocidades da distância vencedora. Em empate, é necessário decidir em nova votação.
4. Antes de largar, confira os comandos, o ambiente e a recuperação de posse. Sistemas não assumidos ficam no piloto automático. Os grupos em controle manual ajustam seus próprios comandos. A Mesa pode pausar, retomar, intervir e encerrar a sala.

Uma aba de Mesa por sala. Se a Mesa for recarregada, confirme os controles antes de continuar. Se a posse de um grupo expirar, volte à seleção e assuma-o novamente.

## Desenvolver e verificar

Node 24 e o lockfile do repositório:

```sh
npm ci
npm run typecheck:corrida
npm run test:organismo
npm run dev:corrida
```

A entrada local é `http://127.0.0.1:8080/sistemas-em-corrida/`. O [contrato de transporte](docs/TRANSPORTE-FIRESTORE.md) documenta o build estático, os identificadores públicos Web, o cálculo de franquia Spark e a recuperação de sala. O [roteiro de aceite](docs/ACEITE-FIRESTORE.md) separa motor, emuladores, origem HTTPS e aparelhos reais. As [regras do projeto](firebase/README.md) são um fragmento isolado; não substituir as regras compartilhadas por ele.

## Publicação

`npm run build:corrida` gera o frontend estático para o subdiretório `/sistemas-em-corrida/` do Lab-RA. O multiplayer usa o aplicativo Web próprio no projeto Firebase já usado pelo DERIVA e a coleção separada `salasCorrida`. Não usa Firebase Hosting, Analytics nem dados dos outros jogos. O antigo pacote Node/PostgreSQL continua disponível em histórico; não é o runtime deste candidato.

O card só deve ser habilitado depois de conferir a origem HTTPS, o login autorizado da Mesa, a capacidade compartilhada e os testes de regressão do DERIVA. A validação técnica não equivale a uma partida de turma. O modelo fisiológico é exclusivamente educacional, não um instrumento clínico nem uma previsão individual de desempenho.

GLB original: SHA-256 `ea48038c94cd50bd4ab006c9a011c8472217109d70509f4bb963e359e624e787`. [Autoria e licença](LICENCA.md).
