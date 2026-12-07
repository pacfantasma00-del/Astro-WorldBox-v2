# Astro WorldBox v2 — fallback limpo

Esqueleto limpo de fallback para o projeto Astro WorldBox, preparado
em 07/12/2026 a pedido de Eli.

**Não é o repositório original.** O original continua sendo
`pacfantasma00-del/World-box`. Este diretório só vira um repo novo
(`Astro-WorldBox-v2`, público, TypeScript) se o PR #1 do original
ficar bloqueado — ver `PLAN.md`.

## Regras de ciclo de vida de tarefa

1. Tarefa nova fica `recebida`, sem evidência fabricada.
2. Não dá para marcar uma tarefa `recebida` direto como `concluída`
   — ela precisa passar por `em_andamento` primeiro.
3. Conclusão exige evidência **e** um auditor independente
   (o auditor não pode ser o criador da tarefa).

Sem pagamento real aqui: nenhum Pix sintético, nenhum Pix real,
nenhuma confirmação simulada de pagamento.

## Scripts

```bash
npm install
npm test        # tsx --test src/astro/task.test.ts
npm run lint    # tsc --noEmit
npm run build   # vite build
```

> Testes rodados em 07/12/2026 no esqueleto limpo, com autorização do Eli:
> `npm test` — 3/3 passaram; `npm run lint` — ok; `npm run build` — ok.

## Estrutura

```
.
├── PLAN.md
├── IA-REPO.md
├── README.md
├── package.json
├── tsconfig.json
├── index.html
└── src/
    ├── main.ts
    └── astro/
        ├── task.ts
        └── task.test.ts
```
