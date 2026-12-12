# Sistemas em Corrida

Experiência didática de Fisiologia do Exercício: oito grupos regulam um atleta e escolhem uma meta coletiva. A Mesa administra a sala, o telão 16:9 mostra somente corrida, ambiente e VO₂, e cada grupo interage no seu painel. O modelo é uma simulação pedagógica, não um simulador clínico nem uma previsão de desempenho real.

**Estado desta revisão:** candidata de validação. A existência do código nesta branch não libera o card público.

## Executar e testar

Node.js 22.16+ compatível com o lockfile (desenvolvimento conferido com Node 24).
  
    npm ci
    npm run typecheck
    npm run test:organismo
    npm run dev

A estação de desenvolvimento fica em `http://localhost:8080/`. Escolha **Abrir sala** na Mesa e entre com o mesmo código nos oito grupos e no telão. Separe o código da sala do token de posse, que não deve ser compartilhado. A opção de ensaio funciona isoladamente. Para testes no navegador: `npx playwright install chromium`, depois `npm run test:browser` com o servidor em execução. Opcional: `CORRIDA_URL` e `CHROMIUM_PATH`.

## Produção

O GitHub Pages do Lab-RA hospeda o catálogo, não a execução do jogo. O jogo roda como serviço Node/TanStack Start/Nitro na raiz de uma origem HTTPS. Os grupos e o telão sincronizam por HTTP com o PostgreSQL compartilhado; a Mesa é a autoridade da simulação. Não há Firebase. Configure `DATABASE_URL` somente no servidor, aplique `npm run db:migrate` e execute `npm run build` e `npm start`. PGlite em memória é para ensaio, não produção. O card só aponta ao runtime após a validação desse ambiente.

## Referências e limites

Veja [o complemento de integração](docs/GDD-COMPLEMENTO-INTEGRACAO-2026-12-12.md) e o [registro dos testes](VALIDACAO-MOTOR.json). Não confundir o teste numérico com um playtest de turma. O GLB original permanece inalterado (SHA-256 `ea48038c94cd50bd4ab006c9a011c8472217109d70509f4bb963e359e624e787`).
