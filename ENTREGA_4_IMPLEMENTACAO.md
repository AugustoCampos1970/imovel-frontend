# Entrega 4 — Implementação UI/API

_Período oficial: 13/10/2026 00:00 a 30/11/2026 23:59_

Este documento registra o escopo técnico implementado localmente. Ele não atribui autoria e não substitui os cartões do Trello nem os commits reais dos integrantes.

## 8 tarefas de API

| Código | Implementação | Critério verificado |
|---|---|---|
| API-01 | Token Bearer JWT HS256 e `/api/auth/me` | Token assinado, expirável e token inválido retorna 401 |
| API-02 | Anúncios vinculados ao proprietário | POST autenticado e GET `/api/properties/mine` |
| API-03 | Edição de imóvel | PUT protegido e somente proprietário pode editar |
| API-04 | Exclusão lógica | DELETE altera `is_active` e remove anúncio da vitrine |
| API-05 | Favoritos por usuário | GET lista somente favoritos da sessão |
| API-06 | Alternância e remoção de favoritos | POST/DELETE autenticados e sem vazamento entre contas |
| API-07 | Estatísticas dinâmicas | Totais calculados em `users`, `properties` e `favorites` |
| API-08 | Filtros e paginação enriquecidos | Banheiros, área, preço, cidade, UF, total e `has_next` |

## 8 tarefas de UI

| Código | Implementação | Critério verificado |
|---|---|---|
| UI-01 | Cliente HTTP central | URL, timeout, token Bearer e erros em `src/api.js` |
| UI-02 | Sessão integrada | Login/cadastro salvam token e 401 encerra sessão |
| UI-03 | Favoritos sincronizados | Página, badge, cards e modal usam dados do usuário |
| UI-04 | Tela “Meus anúncios” | Listagem autenticada dos anúncios da conta |
| UI-05 | Formulário de edição | Modal envia PUT e atualiza o card |
| UI-06 | Exclusão com confirmação | Modal envia DELETE e remove o anúncio da lista |
| UI-07 | Estatísticas no Hero | Cards consultam `/api/stats` |
| UI-08 | Busca e navegação pela API | Ordenação, paginação, filtros avançados e cold start |

## Integração demonstrável

1. Cadastrar ou entrar.
2. Publicar anúncio autenticado.
3. Abrir “Meus anúncios”.
4. Editar o anúncio.
5. Excluir o anúncio com confirmação.
6. Favoritar um imóvel e conferir a página de favoritos.
7. Entrar com outra conta e comprovar o isolamento dos favoritos.
8. Filtrar, ordenar e trocar de página.
9. Conferir os números reais no Hero.

## Validações executadas

- 34/34 testes integrados do backend aprovados em banco isolado.
- Migração de uma cópia do banco SQLite legado aprovada.
- OpenAPI contém login, sessão, favoritos, PUT e DELETE.
- Build Vite aprovado.
- Auditoria das dependências de produção: 0 vulnerabilidades.

## Pendências externas ao código

- Criar/atualizar os 16 cartões no Trello.
- Distribuir responsáveis reais.
- Cada integrante revisar e realizar seus próprios commits.
- Configurar PostgreSQL e `JWT_SECRET_KEY` no Render.
- Publicar backend e frontend.
- Executar teste final nas URLs públicas.
