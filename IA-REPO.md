# Nota — repo da IA própria do Eli

Pacote já pronto em `~/workspace/ia-propria-eli/` (não foi criado repo ainda).

## Nome proposto

- **`ia-propria-eli`** — simples, igual à pasta, fácil de achar.
- Alternativa, se preferir um nome de produto: `assistente-do-eli`.

Recomendação: `ia-propria-eli`, **privado** — o pacote é da IA pessoal
dele, com memória e configuração próprias. Não faz sentido público
como o WorldBox.

## O que iria para o repo

Arquivos que já existem em `~/workspace/ia-propria-eli/`:

- `README.md` — como instalar e usar
- `install.sh` — instalador (Debian/Ubuntu)
- `docker-compose.yml` — Ollama + Open WebUI
- `config.yaml` — idioma pt-BR, fuso America/Sao_Paulo, modelo por RAM
- `CHECKLIST.md` — passos de instalação
- `dados/memoria.md` — memória inicial da IA

## O que NÃO iria

- Nenhuma senha, token ou credencial.
- Nenhum dado pessoal além do que já está no `dados/memoria.md`.
- Nenhum arquivo do WorldBox.

## Próximo passo

Só criar o repo depois que Eli confirmar: nome `ia-propria-eli`,
**privado**, e que o pacote já foi testado no notebook Linux dele.
Criar o repo antes de testar no notebook não resolve nada — o
primeiro passo continua sendo copiar a pasta para o notebook e rodar
`./install.sh` lá.
