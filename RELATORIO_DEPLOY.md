# Relatório técnico — Entrega 4 ImóvelFácil

_Atualizado em 25/10/2026_

## Estado local

A implementação técnica da Entrega 4 está preparada no diretório de trabalho, sem commits criados e sem atribuição artificial de autoria.

### API

- JWT Bearer assinado e sessão `/api/auth/me`.
- Anúncios vinculados ao proprietário.
- Listagem “meus anúncios”.
- PUT com autorização do proprietário.
- DELETE lógico.
- Favoritos isolados por usuário.
- Estatísticas calculadas no banco.
- Filtros avançados e resposta paginada opcional.
- Schema PostgreSQL alinhado ao SQLAlchemy.
- 34 testes integrados aprovados.

### UI

- Cliente HTTP central com `fetch`, token e timeout.
- Login e cadastro integrados ao Bearer.
- Hero com estatísticas reais.
- Ordenação e paginação pela API.
- Filtros de banheiros e área.
- Favoritos por conta.
- Tela “Meus anúncios”.
- Edição e exclusão com confirmação.
- Mensagem de cold start e estados vazios.
- Build Vite aprovado.

## Qualidade verificada

| Verificação | Resultado |
|---|---|
| Testes da API | 34/34 aprovados |
| Migração SQLite legado | Aprovada em cópia isolada |
| OpenAPI | Novos endpoints presentes |
| Build frontend | Aprovado |
| Dependências de produção | 0 vulnerabilidades no `npm audit --omit=dev` |

As ferramentas de desenvolvimento ainda apresentam avisos do ecossistema Vite/PostCSS no audit completo; elas não fazem parte do bundle publicado e o npm informou não haver correção disponível nas versões atuais instaladas.

## Pendências manuais

1. Registrar tarefas e responsáveis no Trello.
2. Os integrantes revisarem e criarem commits reais com e-mails autorizados.
3. Configurar PostgreSQL e variáveis no Render.
4. Fazer os deploys.
5. Testar as URLs públicas e coletar evidências.

## Regra de autoria

Somente os quatro e-mails autorizados podem integrar commits aos repositórios oficiais. Nenhum commit foi criado durante esta implementação automática; a autoria deve corresponder à revisão e ao trabalho real de cada integrante.
