# DERIVA — Jornada Ética entre Ilhas (modo solo, fatia 1)

Código-fonte do jogo publicado em `/deriva-jornada/`. Next.js com exportação estática.

Para gerar a pasta publicada:

    pnpm install
    NEXT_PUBLIC_BASE_PATH=/deriva-jornada pnpm exec next build
    # copiar o conteúdo de out/ para ../deriva-jornada/

Diretrizes de autoria em `v0_memories/user/deriva-diretrizes.md`.
Scripts de auditoria: `scripts/audit-texts.ts`, `scripts/scene-check.ts`, `scripts/playthrough.ts`, `scripts/viability.ts` (rodar com tsx).
Esta pasta não substitui `deriva/` (versão 3D anterior).
