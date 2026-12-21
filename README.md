# AgendaPet

> Gestão simples para pet shops e clínicas veterinárias pequenas: agenda de serviços, estoque com validade e lembretes para o tutor.

**Status:** 🚧 Em desenvolvimento (na fila, após o FluxoClaro)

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
| Testes | Jest |
| CI | GitHub Actions |

## Como rodar

> Em construção. Quando o MVP estiver pronto, esta seção terá o passo a passo (`docker compose up` + `npm run dev`).

## Roadmap

Veja [docs/ROADMAP.md](docs/ROADMAP.md).

## Licença

MIT
