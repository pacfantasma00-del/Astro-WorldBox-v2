# Plano B — Astro WorldBox (fallback limpo)

> Plano preparado em 07/12/2026, a pedido de Eli.
> **Nada foi criado no GitHub, nada foi mergeado, nada do clone em `/tmp/worldbox` foi executado nem copiado.**
> Este é só o plano + o esqueleto limpo, pronto para usar se o WorldBox original travar.

## Quando usar este plano

Usar o fallback **somente se** o PR #1 do repositório original
`pacfantasma00-del/World-box` ficar bloqueado por um destes motivos:

1. A anotação do CI (1 em cada job, 21/11/2026) for um erro real, e não só um aviso;
2. O teste/build local falhar e não houver correção simples;
3. O PR #1 não puder ser marcado como pronto / mergeado.

Enquanto o PR #1 estiver verde e mergeável, **não criar o repo novo**.
O original continua sendo o caminho principal.

## Repo fallback proposto

- **Nome:** `Astro-WorldBox-v2`
- **Visibilidade:** público (igual ao original)
- **Linguagem:** TypeScript
- **Conta:** a mesma conta GitHub de Eli (`pacfantasma00-del`)
- **Base:** esqueleto limpo em `~/workspace/astro-fallback/` — código escrito do zero
  para este plano, sem copiar arquivos do clone em `/tmp/worldbox`.

## O que ele mantém

Do **PR #1** — "verified task lifecycle, CI baseline, and safe payment boundaries":
- Ciclo de vida de tarefa verificado: tarefa nova fica `recebida`, sem evidência fabricada.
- Não dá para marcar uma tarefa `recebida` direto como `concluída`.
- Conclusão só com evidência **e** auditor independente.
- Base de CI: `test` + `lint` + `build` no GitHub Actions.
- Sem cobrança Pix sintética e sem confirmação simulada de pagamento no cliente.

Do **PR #2** — "hardening: evidence contract and safe Termux observability":
- Contrato de execução/evidência: status, classificação e conclusão verificada
  são coisas separadas.
- Observabilidade só de leitura no Termux/Android: memória, CPU, temperatura
  da bateria, armazenamento, PM2, Node e saúde do Ollama local.
- Watcher de temperatura da bateria só consultivo, com limites de
  aviso/crítico e toast opcional. Sem root, sem mudar governador de CPU,
  kernel, swap ou wakelocks.

## O que ele descarta

- Todo o histórico de commits e as branches `astro/real-execution-baseline`
  e `astro-hardening/device-observability-v1` do repo original — o fallback
  começa limpo, com 1 commit inicial.
- QR decorativo de Pix e controle simulado de aprovação de Pix.
- Qualquer código de pagamento real: nenhum Pix real, nenhum provedor,
  nenhum webhook e nenhuma persistência de pagamento até haver provedor
  real + verificação por webhook + persistência durável — igual ao PR #1.
- Qualquer arquivo copiado do clone em `/tmp/worldbox`. Não executar nada dele.

## Ordem de execução, se o fallback for acionado

1. Eli confirma: nome `Astro-WorldBox-v2`, público, na conta dele.
2. Criar o repo vazio no GitHub (só depois dessa confirmação).
3. Subir o esqueleto deste diretório como commit inicial.
4. Rodar o CI (`test`, `lint`, `build`) e confirmar verde antes de qualquer
   outra coisa.
5. Só depois, recriar em PRs separados, nesta ordem:
   - PR 1: ciclo de vida de tarefa + CI (o que está em `src/astro/`).
   - PR 2: contrato de evidência + observabilidade Termux (ainda a escrever,
     só de leitura, para testar no moto g56 5G).
6. Não configurar pagamento real em nenhuma etapa.

## O que ainda falta decidir (só Eli)

- Confirmar o nome `Astro-WorldBox-v2` (ou outro nome).
- Confirmar que pode criar o repo na conta dele.
- Autorizar rodar `npm test` / `npm run build` localmente neste esqueleto
  limpo — diferente do clone antigo, este código foi escrito do zero aqui.
