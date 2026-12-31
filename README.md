# AgendaPet

> Gestão simples para pet shops e clínicas veterinárias pequenas: agenda de serviços, estoque com validade e lembretes para o tutor.

[![CI](https://github.com/gustvtech/agenda-pet/actions/workflows/ci.yml/badge.svg)](https://github.com/gustvtech/agenda-pet/actions/workflows/ci.yml)

**Status:** 🚧 Em desenvolvimento — scaffold (api + web), CI e regra de conflito de agenda prontos

## O problema

Pet shops pequenos controlam banho, tosa e consultas em caderno ou planilha, descobrem produto vencido só quando o cliente reclama e perdem retorno porque ninguém lembra o tutor da próxima vacina ou do próximo banho.

## A solução

O AgendaPet junta agenda, cadastro de pets/tutores e estoque num lugar só, com lembretes automáticos e alerta de validade — pensado para quem atende no balcão e não tem tempo para sistema complicado.

## Funcionalidades planejadas

- [ ] Cadastro de tutores e pets (raça, peso, observações, vacinas)
- [ ] Agenda de serviços (banho, tosa, consulta) com duração e profissional
- [ ] Lembretes de retorno e de vacina vencendo
- [ ] Estoque com lote e validade, alerta de vencimento próximo
- [ ] Histórico de atendimentos por pet
- [ ] Relatório simples do dia: atendimentos, faturamento e faltas

## Stack

| Camada | Tecnologia |
| --- | --- |
| Frontend | React + TypeScript + Vite |
| Backend | NestJS (Node.js + TypeScript) |
| Banco de dados | PostgreSQL |
| Testes | Vitest |
| CI | GitHub Actions |

## Como rodar

Pré-requisitos: Node.js 22+ e npm. Docker é opcional (sobe PostgreSQL + API).

```bash
npm install
npm run dev:api   # API NestJS em http://localhost:3000/api/health
npm run dev       # frontend Vite em http://127.0.0.1:5173 (proxy /api)
```

Com Docker:

```bash
docker compose up --build   # PostgreSQL 17 + API
```

Qualidade:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

Estrutura: monorepo com workspaces npm — `apps/api` (NestJS) e `apps/web`
(React + Vite). A regra de conflito de horários da agenda já vive em
`apps/api/src/scheduling/` com testes; cadastro de tutores/pets e a agenda
em si são as próximas etapas do [roadmap](docs/ROADMAP.md).

## Roadmap

Veja [docs/ROADMAP.md](docs/ROADMAP.md).

## Licença

MIT
