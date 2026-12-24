# Modelo dos quadros Trello — Entrega 4

**Projeto:** ImóvelFácil  
**Período:** 13/10/2026 a 30/11/2026  
**Escopo:** mínimo de 8 tarefas de API, 8 tarefas de UI e integração completa.

> **Nota sobre autoria:** os nomes abaixo são **responsáveis sugeridos para os cartões, revisão e futuro commit**. Eles não afirmam que essas pessoas já escreveram o código. Cada integrante deverá revisar a implementação e criar seu próprio commit, com seu e-mail autorizado, antes de o cartão ser encerrado oficialmente.

## Membros do Trello

| Membro | E-mail autorizado |
|---|---|
| Janayna Nascimento | `janayna.nasc2022@gmail.com` |
| F. Silva | `fsilvasmbg@gmail.com` |
| Mara Rakel | `mara.rakel2016@outlook.com` |
| Augusto Campos | `1977campos7@gmail.com` |

## Organização comum aos dois quadros

### Listas

1. `📌 Regras e Definition of Done`
2. `🟦 Sprint 1 — Base segura (13/10 a 25/10)`
3. `🟩 Sprint 2 — Recursos do usuário (26/10 a 08/11)`
4. `🟨 Sprint 3 — Busca e indicadores (09/11 a 22/11)`
5. `🧪 Sprint 4 — QA, evidências e deploy (23/11 a 30/11)`
6. `👀 Revisão dos integrantes`
7. `✅ Concluído oficialmente`

### Etiquetas

- Azul: `API`
- Roxa: `UI`
- Vermelha: `Segurança / prioridade alta`
- Laranja: `Banco de dados`
- Verde: `Integração UI/API`
- Amarela: `Testes / QA`
- Cinza: `Implementado localmente`
- Rosa: `Documentação / deploy`

### Cartão fixo — Definition of Done

**Descrição:** Um cartão só pode ir para `✅ Concluído oficialmente` quando a implementação, revisão, teste, evidência e autoria real estiverem confirmados.

**Checklist — Definition of Done**

- [x] Implementação técnica preparada localmente.
- [x] Critério funcional definido no cartão.
- [ ] Responsável indicado revisar o código.
- [ ] Revisor indicado aprovar a alteração.
- [ ] Testes do cartão executados pelo responsável.
- [ ] Evidência anexada ao Trello.
- [ ] Commit criado pelo integrante real com e-mail autorizado.
- [ ] Push/PR aprovado pela validação de autores.
- [ ] Cartão movido para `✅ Concluído oficialmente`.

---

# Quadro 1 — Entrega 4 · API

**Descrição do quadro:** Evolução do backend FastAPI para autenticação real, dados por usuário, CRUD protegido, favoritos, estatísticas, filtros e testes.

## Sprint 1 — Base segura

### API-01 — Implementar autenticação JWT Bearer e sessão `/me`

- **Responsável sugerida:** Mara Rakel
- **Revisor sugerido:** Augusto Campos
- **Prazo:** 18/10/2026
- **Etiquetas:** `API`, `Segurança / prioridade alta`, `Integração UI/API`, `Implementado localmente`
- **Status:** Implementado localmente; pendente revisão e commit do responsável.

**Descrição:** Substituir o token previsível por JWT HS256 assinado, com expiração, dependência `HTTPBearer` e endpoint para consultar o usuário autenticado.

**Critérios de aceite:** login e cadastro retornam token assinado; `/api/auth/me` responde com o usuário do token; token ausente, inválido ou expirado retorna 401.

**Checklist — Implementação**

- [x] Configurar `JWT_SECRET_KEY` e duração do token.
- [x] Implementar criação e validação do JWT HS256.
- [x] Criar dependências de autenticação obrigatória e opcional.
- [x] Atualizar cadastro e login para retornarem `access_token`.
- [x] Criar `GET /api/auth/me`.
- [x] Remover listagem pública de usuários.
- [x] Tratar token malformado sem erro 500.
- [x] Cobrir sessão e validações nos testes integrados.
- [ ] Mara revisar o código e executar os testes do cartão.
- [ ] Augusto aprovar a revisão.
- [ ] Mara criar o commit real do cartão.

**Evidências sugeridas:** resposta do login sem mostrar o token completo, `/me` com 200 e `/me` sem token com 401.

---

### API-02 — Vincular anúncios ao proprietário e criar “Meus anúncios”

- **Responsável sugerido:** F. Silva
- **Revisora sugerida:** Janayna Nascimento
- **Prazo:** 23/10/2026
- **Etiquetas:** `API`, `Banco de dados`, `Segurança / prioridade alta`, `Implementado localmente`
- **Status:** Implementado localmente; pendente revisão e commit do responsável.

**Descrição:** Adicionar `owner_id` aos imóveis, exigir autenticação na criação e disponibilizar uma rota que liste somente os anúncios ativos da conta.

**Critérios de aceite:** POST sem sessão retorna 401; POST autenticado grava o proprietário; `/api/properties/mine` não mostra imóveis de outras contas.

**Checklist — Implementação**

- [x] Adicionar `owner_id` e relacionamento com usuários.
- [x] Exigir usuário autenticado no POST de imóveis.
- [x] Associar automaticamente o imóvel ao usuário da sessão.
- [x] Criar `GET /api/properties/mine`.
- [x] Preservar dados do SQLite legado com migração de coluna.
- [x] Atribuir anúncios seed ao usuário seed.
- [x] Expor `owner_id` no contrato de saída.
- [x] Testar criação com e sem autenticação.
- [ ] F. Silva revisar a migração e o endpoint.
- [ ] Janayna validar a resposta consumida pela interface.
- [ ] F. Silva criar o commit real do cartão.

**Evidências sugeridas:** POST com 401, POST com 201 e resposta de `/properties/mine` contendo apenas anúncios da conta.

---

## Sprint 2 — Recursos do usuário

### API-03 — Permitir edição somente pelo proprietário

- **Responsável sugerido:** F. Silva
- **Revisor sugerido:** Augusto Campos
- **Prazo:** 31/10/2026
- **Etiquetas:** `API`, `Segurança / prioridade alta`, `Integração UI/API`, `Implementado localmente`
- **Status:** Implementado localmente; pendente revisão e commit do responsável.

**Descrição:** Criar edição parcial dos dados de um imóvel e impedir que uma conta altere o anúncio de outra.

**Critérios de aceite:** proprietário recebe 200; outro usuário recebe 403; imóvel inexistente recebe 404; payload sem alteração recebe 400.

**Checklist — Implementação**

- [x] Criar schema `PropertyUpdate` com campos opcionais.
- [x] Normalizar UF e validar números e textos.
- [x] Criar verificação reutilizável de propriedade do anúncio.
- [x] Implementar `PUT /api/properties/{id}`.
- [x] Rejeitar payload vazio.
- [x] Retornar o imóvel atualizado no contrato padrão.
- [x] Testar proprietário, outra conta e payload vazio.
- [ ] F. Silva revisar validações e executar o cenário manual.
- [ ] Augusto revisar os controles de autorização.
- [ ] F. Silva criar o commit real do cartão.

**Evidências sugeridas:** antes/depois do título editado e resposta 403 usando outra conta.

---

### API-04 — Implementar exclusão lógica de anúncio

- **Responsável sugerido:** Augusto Campos
- **Revisor sugerido:** F. Silva
- **Prazo:** 02/11/2026
- **Etiquetas:** `API`, `Banco de dados`, `Segurança / prioridade alta`, `Implementado localmente`
- **Status:** Implementado localmente; pendente revisão e commit do responsável.

**Descrição:** Desativar o imóvel em vez de apagar seu histórico, respeitando a propriedade do anúncio.

**Critérios de aceite:** somente o proprietário pode excluir; o imóvel fica com `is_active=false`; listagem e detalhes deixam de exibi-lo.

**Checklist — Implementação**

- [x] Implementar `DELETE /api/properties/{id}`.
- [x] Reutilizar a verificação de proprietário.
- [x] Definir `is_active=false` sem remoção física.
- [x] Filtrar somente imóveis ativos na vitrine.
- [x] Retornar 404 nos detalhes após exclusão.
- [x] Retornar 403 para outra conta.
- [x] Cobrir exclusão lógica na suíte integrada.
- [ ] Augusto revisar e demonstrar a exclusão.
- [ ] F. Silva conferir a persistência do registro.
- [ ] Augusto criar o commit real do cartão.

**Evidências sugeridas:** DELETE com 200, consulta posterior com 404 e registro preservado no banco como inativo.

---

### API-05 — Isolar favoritos por usuário autenticado

- **Responsável sugerida:** Mara Rakel
- **Revisora sugerida:** Janayna Nascimento
- **Prazo:** 05/11/2026
- **Etiquetas:** `API`, `Banco de dados`, `Segurança / prioridade alta`, `Implementado localmente`
- **Status:** Implementado localmente; pendente revisão e commit do responsável.

**Descrição:** Remover o usuário global “guest” e armazenar favoritos pela chave do usuário autenticado.

**Critérios de aceite:** favoritos de uma conta não aparecem em outra; acesso sem token recebe 401; combinação usuário/imóvel não pode duplicar.

**Checklist — Implementação**

- [x] Alterar `Favorite.user_id` para chave estrangeira inteira.
- [x] Criar restrição única por usuário e imóvel.
- [x] Remover favoritos legados do usuário “guest”.
- [x] Deduplicar dados legados durante a migração.
- [x] Criar `GET /api/favorites` autenticado.
- [x] Retornar imóveis ativos favoritados pela sessão.
- [x] Testar isolamento usando duas contas.
- [ ] Mara revisar autenticação e migração dos favoritos.
- [ ] Janayna validar o contrato usado na vitrine.
- [ ] Mara criar o commit real do cartão.

**Evidências sugeridas:** duas capturas das contas diferentes mostrando listas de favoritos distintas.

---

### API-06 — Adicionar, alternar e remover favoritos

- **Responsável sugerida:** Janayna Nascimento
- **Revisora sugerida:** Mara Rakel
- **Prazo:** 07/11/2026
- **Etiquetas:** `API`, `Integração UI/API`, `Implementado localmente`
- **Status:** Implementado localmente; pendente revisão e commit do responsável.

**Descrição:** Oferecer endpoints idempotentes para marcar e desmarcar um imóvel como favorito e refletir o estado nas respostas da vitrine.

**Critérios de aceite:** POST recebe `property_id` e `is_favorite`; DELETE remove diretamente; imóveis retornam `is_favorite` conforme a sessão.

**Checklist — Implementação**

- [x] Validar imóvel ativo antes de favoritar.
- [x] Implementar `POST /api/favorites`.
- [x] Evitar duplicação ao favoritar novamente.
- [x] Permitir desmarcar pelo POST.
- [x] Implementar `DELETE /api/favorites/{property_id}`.
- [x] Marcar `is_favorite` na listagem e nos detalhes.
- [x] Testar inclusão, consulta e remoção.
- [ ] Janayna revisar contratos e mensagens da API.
- [ ] Mara revisar a proteção das rotas.
- [ ] Janayna criar o commit real do cartão.

**Evidências sugeridas:** card com coração desmarcado/marcado e chamadas POST/DELETE com status 200.

---

## Sprint 3 — Busca e indicadores

### API-07 — Calcular estatísticas dinâmicas do portal

- **Responsável sugerido:** Augusto Campos
- **Revisora sugerida:** Janayna Nascimento
- **Prazo:** 15/11/2026
- **Etiquetas:** `API`, `Banco de dados`, `Integração UI/API`, `Implementado localmente`
- **Status:** Implementado localmente; pendente revisão e commit do responsável.

**Descrição:** Substituir números estáticos por consultas ao banco sobre imóveis, finalidade, tipos, usuários e favoritos.

**Critérios de aceite:** `/api/stats` reflete alterações reais no banco e desconsidera imóveis inativos.

**Checklist — Implementação**

- [x] Contar imóveis ativos disponíveis.
- [x] Contar imóveis para compra.
- [x] Contar imóveis para aluguel.
- [x] Contar lançamentos.
- [x] Contar usuários e favoritos ativos.
- [x] Agrupar imóveis por tipo.
- [x] Definir e validar o schema `StatsOut`.
- [x] Cobrir estatísticas na suíte integrada.
- [ ] Augusto revisar as consultas agregadas.
- [ ] Janayna confirmar os campos consumidos pelo Hero.
- [ ] Augusto criar o commit real do cartão.

**Evidências sugeridas:** resposta de `/api/stats` antes e depois de criar ou excluir logicamente um anúncio.

---

### API-08 — Implementar filtros avançados, ordenação e paginação com metadados

- **Responsável sugerida:** Janayna Nascimento
- **Revisor sugerido:** F. Silva
- **Prazo:** 21/11/2026
- **Etiquetas:** `API`, `Integração UI/API`, `Testes / QA`, `Implementado localmente`
- **Status:** Implementado localmente; pendente revisão e commit do responsável.

**Descrição:** Ampliar a busca com faixa de preço e área, banheiros, localização, cidade, UF, destaque, texto, ordenação no servidor e metadados de página.

**Critérios de aceite:** filtros podem ser combinados; faixas inválidas retornam 400; limite inválido retorna 422; `with_meta=true` informa total e navegação.

**Checklist — Implementação**

- [x] Implementar filtros de tipo, finalidade e texto.
- [x] Implementar preço mínimo e máximo.
- [x] Implementar cidade, UF e localização.
- [x] Implementar quartos, banheiros e área mínima/máxima.
- [x] Implementar filtro de destaque.
- [x] Implementar ordenação por data, preço e área.
- [x] Implementar `limit` e `offset` validados.
- [x] Retornar `total`, `has_next` e `has_previous` com `with_meta=true`.
- [x] Manter resposta em array quando `with_meta` não for usado.
- [x] Testar filtros, ordenação, paginação e erros.
- [ ] Janayna revisar os resultados de cada ordenação.
- [ ] F. Silva revisar limites e validações.
- [ ] Janayna criar o commit real do cartão.

**Evidências sugeridas:** respostas com dois filtros combinados e envelope de paginação mostrando total e próxima página.

---

## Sprint 4 — QA, evidências e deploy da API

### API-QA-01 — Validar testes, migração, OpenAPI e configuração de produção

- **Responsável sugerido:** Augusto Campos
- **Revisores sugeridos:** Mara Rakel, F. Silva e Janayna Nascimento
- **Prazo:** 27/11/2026
- **Etiquetas:** `API`, `Testes / QA`, `Documentação / deploy`, `Banco de dados`, `Implementado localmente`
- **Status:** Validação local concluída; publicação pendente.

**Descrição:** Consolidar a evidência técnica da API e preparar ambiente persistente no Render.

**Checklist — Implementação e QA**

- [x] Executar 34 testes integrados em SQLite isolado.
- [x] Confirmar resultado 34/34.
- [x] Testar migração em cópia do banco legado.
- [x] Validar token malformado.
- [x] Validar novos endpoints no OpenAPI.
- [x] Executar `compileall` e `pip check`.
- [x] Alinhar `database.sql` aos modelos SQLAlchemy.
- [x] Documentar `JWT_SECRET_KEY` e PostgreSQL.
- [x] Configurar validação de autores no GitHub Actions.
- [ ] Cada integrante anexar sua evidência de revisão.
- [ ] Configurar `DATABASE_URL` no Render.
- [ ] Confirmar segredo JWT de produção.
- [ ] Executar os testes na URL publicada.
- [ ] Augusto criar o commit de QA após revisão real.

---

# Quadro 2 — Entrega 4 · UI

**Descrição do quadro:** Integração da interface React com autenticação, favoritos, CRUD de anúncios, estatísticas, filtros, ordenação, paginação e feedback ao usuário.

## Sprint 1 — Base segura

### UI-01 — Centralizar cliente HTTP, token e tratamento de erros

- **Responsável sugerida:** Mara Rakel
- **Revisora sugerida:** Janayna Nascimento
- **Prazo:** 18/10/2026
- **Etiquetas:** `UI`, `Segurança / prioridade alta`, `Integração UI/API`, `Implementado localmente`
- **Status:** Implementado localmente; pendente revisão e commit do responsável.

**Descrição:** Criar um cliente único para ambiente local e produção, envio automático do Bearer, timeout de cold start e tratamento padronizado de erros.

**Critérios de aceite:** todas as telas usam o mesmo cliente; sessão é enviada automaticamente; 401 encerra sessão; timeout recebe mensagem amigável.

**Checklist — Implementação**

- [x] Centralizar URL local e de produção.
- [x] Aceitar `VITE_API_URL` com ou sem `/api`.
- [x] Ler `access_token` ou `token` do armazenamento local.
- [x] Enviar `Authorization: Bearer` automaticamente.
- [x] Implementar timeout de 75 segundos.
- [x] Normalizar parâmetros de consulta.
- [x] Normalizar mensagens de erro Pydantic e timeout.
- [x] Encerrar sessão em resposta 401.
- [x] Substituir Axios por `fetch` nativo.
- [x] Remover vulnerabilidades de produção associadas ao Axios.
- [ ] Mara revisar o fluxo de sessão.
- [ ] Janayna revisar o consumo pelos filtros.
- [ ] Mara criar o commit real do cartão.

**Evidências sugeridas:** aba Network mostrando Bearer e tela com mensagem durante cold start.

---

### UI-02 — Integrar cadastro, login, logout e sessão expirada

- **Responsável sugerida:** Mara Rakel
- **Revisor sugerido:** Augusto Campos
- **Prazo:** 23/10/2026
- **Etiquetas:** `UI`, `Segurança / prioridade alta`, `Integração UI/API`, `Implementado localmente`
- **Status:** Implementado localmente; pendente revisão e commit do responsável.

**Descrição:** Conectar os formulários à autenticação real, persistir a sessão e impedir operações protegidas sem login.

**Critérios de aceite:** cadastro/login guardam o token; recarregar mantém sessão; logout limpa dados; operação protegida abre autenticação.

**Checklist — Implementação**

- [x] Conectar cadastro a `/auth/register`.
- [x] Conectar login a `/auth/login`.
- [x] Persistir resposta da sessão no armazenamento local.
- [x] Exibir usuário e indicador de sessão ativa.
- [x] Confirmar logout antes de limpar a sessão.
- [x] Redirecionar usuário anônimo ao clicar em anunciar.
- [x] Redirecionar usuário anônimo ao clicar em favoritos.
- [x] Tratar expiração ou invalidação do token.
- [x] Exibir erros de autenticação da API.
- [ ] Mara revisar cadastro, login e logout manualmente.
- [ ] Augusto validar sessão expirada.
- [ ] Mara criar o commit real do cartão.

**Evidências sugeridas:** sequência cadastro → sessão ativa → logout e tentativa de acesso protegido.

---

## Sprint 2 — Recursos do usuário

### UI-03 — Criar página e sincronização de favoritos por conta

- **Responsável sugerido:** Augusto Campos
- **Revisora sugerida:** Mara Rakel
- **Prazo:** 02/11/2026
- **Etiquetas:** `UI`, `Integração UI/API`, `Implementado localmente`
- **Status:** Implementado localmente; pendente revisão e commit do responsável.

**Descrição:** Buscar favoritos do usuário, sincronizar card, detalhes, badge e página dedicada, sem depender somente da página atual da vitrine.

**Critérios de aceite:** badge mostra a lista da conta; marcar ou desmarcar atualiza todas as telas; outra conta possui lista independente.

**Checklist — Implementação**

- [x] Carregar `GET /favorites` após autenticação.
- [x] Criar estado separado para a lista de favoritos.
- [x] Integrar ação de favoritar/desfavoritar.
- [x] Atualizar coração no card.
- [x] Atualizar coração no modal de detalhes.
- [x] Atualizar badge do cabeçalho.
- [x] Criar página “Meus Favoritos”.
- [x] Exibir estado vazio amigável.
- [x] Exigir autenticação para acessar favoritos.
- [ ] Augusto revisar com duas contas diferentes.
- [ ] Mara conferir o comportamento com token inválido.
- [ ] Augusto criar o commit real do cartão.

**Evidências sugeridas:** duas contas com badges e listas diferentes.

---

### UI-04 — Criar tela “Meus anúncios”

- **Responsável sugerido:** F. Silva
- **Revisora sugerida:** Janayna Nascimento
- **Prazo:** 04/11/2026
- **Etiquetas:** `UI`, `Integração UI/API`, `Implementado localmente`
- **Status:** Implementado localmente; pendente revisão e commit do responsável.

**Descrição:** Adicionar navegação e tela autenticada com os anúncios ativos publicados pela conta.

**Critérios de aceite:** menu aparece para usuário logado; tela consulta `/properties/mine`; oferece ações de editar e excluir; contempla loading, erro e lista vazia.

**Checklist — Implementação**

- [x] Adicionar item “Meus anúncios” no menu desktop.
- [x] Adicionar item “Meus anúncios” no menu móvel.
- [x] Criar componente de gerenciamento.
- [x] Consultar `/properties/mine`.
- [x] Exibir imagem, preço, localização e características.
- [x] Exibir loading.
- [x] Exibir mensagens de erro.
- [x] Exibir estado vazio.
- [x] Adicionar botões Editar e Excluir.
- [ ] F. Silva revisar a responsividade.
- [ ] Janayna revisar consistência visual com a vitrine.
- [ ] F. Silva criar o commit real do cartão.

**Evidências sugeridas:** tela com dois anúncios da conta e teste de estado vazio em outra conta.

---

### UI-05 — Criar formulário de edição de imóvel

- **Responsável sugerido:** F. Silva
- **Revisor sugerido:** Augusto Campos
- **Prazo:** 06/11/2026
- **Etiquetas:** `UI`, `Integração UI/API`, `Implementado localmente`
- **Status:** Implementado localmente; pendente revisão e commit do responsável.

**Descrição:** Permitir edição de todos os campos relevantes em modal e atualizar a lista sem recarregar a aplicação.

**Critérios de aceite:** modal abre preenchido; PUT envia números corretamente; sucesso substitui o card; erro da API é exibido.

**Checklist — Implementação**

- [x] Abrir modal a partir do botão Editar.
- [x] Preencher formulário com dados atuais.
- [x] Permitir editar título e descrição.
- [x] Permitir editar tipo, finalidade e preço.
- [x] Permitir editar endereço, bairro, cidade e UF.
- [x] Permitir editar quartos, banheiros e área.
- [x] Permitir editar imagem e destaque.
- [x] Converter campos numéricos antes do PUT.
- [x] Mostrar loading e erros.
- [x] Atualizar o card após sucesso.
- [ ] F. Silva revisar validações e teclado móvel.
- [ ] Augusto validar a atualização persistida na API.
- [ ] F. Silva criar o commit real do cartão.

**Evidências sugeridas:** captura do formulário preenchido e do card atualizado.

---

### UI-06 — Criar exclusão com confirmação e feedback

- **Responsável sugerido:** Augusto Campos
- **Revisor sugerido:** F. Silva
- **Prazo:** 08/11/2026
- **Etiquetas:** `UI`, `Segurança / prioridade alta`, `Integração UI/API`, `Implementado localmente`
- **Status:** Implementado localmente; pendente revisão e commit do responsável.

**Descrição:** Evitar exclusão acidental usando diálogo de confirmação e retirar o anúncio da tela após resposta bem-sucedida.

**Critérios de aceite:** cancelar não altera dados; confirmar envia DELETE; card é removido; erro mantém o anúncio e apresenta mensagem.

**Checklist — Implementação**

- [x] Adicionar botão Excluir em cada anúncio próprio.
- [x] Criar diálogo de confirmação.
- [x] Mostrar o título do imóvel no aviso.
- [x] Oferecer Cancelar e Confirmar exclusão.
- [x] Desabilitar ações durante a requisição.
- [x] Enviar DELETE autenticado.
- [x] Remover o card somente após sucesso.
- [x] Exibir mensagem de sucesso ou erro.
- [ ] Augusto revisar o fluxo completo.
- [ ] F. Silva validar integração com exclusão lógica.
- [ ] Augusto criar o commit real do cartão.

**Evidências sugeridas:** diálogo aberto, cancelamento sem efeito e confirmação removendo o card.

---

## Sprint 3 — Busca e indicadores

### UI-07 — Exibir estatísticas dinâmicas no Hero

- **Responsável sugerida:** Janayna Nascimento
- **Revisora sugerida:** Mara Rakel
- **Prazo:** 17/11/2026
- **Etiquetas:** `UI`, `Integração UI/API`, `Implementado localmente`
- **Status:** Implementado localmente; pendente revisão e commit do responsável.

**Descrição:** Trocar os números fixos do Hero pelos totais retornados por `/api/stats`.

**Critérios de aceite:** cards mostram imóveis disponíveis, à venda, para aluguel e lançamentos; loading não exibe números falsos.

**Checklist — Implementação**

- [x] Consultar `/api/stats` ao abrir a home.
- [x] Armazenar estatísticas separadamente da vitrine.
- [x] Exibir quantidade de imóveis disponíveis.
- [x] Exibir quantidade de imóveis à venda.
- [x] Exibir quantidade de imóveis para aluguel.
- [x] Exibir quantidade de lançamentos.
- [x] Formatar números em português.
- [x] Exibir indicador enquanto carrega.
- [x] Atualizar estatísticas após publicar anúncio.
- [ ] Janayna revisar layout desktop e móvel.
- [ ] Mara validar comportamento quando a API demora.
- [ ] Janayna criar o commit real do cartão.

**Evidências sugeridas:** Hero e resposta de `/api/stats` com os mesmos valores.

---

### UI-08 — Integrar filtros avançados, ordenação e paginação do servidor

- **Responsável sugerida:** Janayna Nascimento
- **Revisor sugerido:** F. Silva
- **Prazo:** 22/11/2026
- **Etiquetas:** `UI`, `Integração UI/API`, `Testes / QA`, `Implementado localmente`
- **Status:** Implementado localmente; pendente revisão e commit do responsável.

**Descrição:** Fazer a vitrine consultar filtros, ordenação e páginas no backend, incluindo total real de resultados.

**Critérios de aceite:** filtros enviam parâmetros corretos; ordenação vem do servidor; navegação usa `limit/offset`; limpar restaura a busca.

**Checklist — Implementação**

- [x] Manter busca por palavra-chave.
- [x] Manter filtros de tipo, finalidade, localização e preço.
- [x] Adicionar filtro de banheiros.
- [x] Adicionar área mínima e máxima.
- [x] Criar botão Limpar.
- [x] Enviar `sort` ao backend.
- [x] Solicitar `with_meta=true`.
- [x] Implementar paginação com seis itens por página.
- [x] Exibir total retornado pela API.
- [x] Desabilitar Anterior/Próxima nos limites.
- [x] Reiniciar na primeira página após filtro ou ordenação.
- [x] Exibir mensagem de cold start do Render.
- [ ] Janayna revisar combinações de filtros.
- [ ] F. Silva validar paginação e estados vazios.
- [ ] Janayna criar o commit real do cartão.

**Evidências sugeridas:** aba Network com parâmetros, página 1/2 e mudança de ordenação alterando a sequência.

---

## Sprint 4 — QA, evidências e deploy da UI

### UI-QA-01 — Validar build, dependências e fluxo integrado

- **Responsável sugerida:** Janayna Nascimento
- **Revisores sugeridos:** Mara Rakel, F. Silva e Augusto Campos
- **Prazo:** 28/11/2026
- **Etiquetas:** `UI`, `Testes / QA`, `Documentação / deploy`, `Integração UI/API`, `Implementado localmente`
- **Status:** Build e auditoria local concluídos; publicação pendente.

**Descrição:** Consolidar a qualidade da interface e registrar evidências do fluxo completo antes do deploy.

**Checklist — Implementação e QA**

- [x] Executar build Vite de produção.
- [x] Confirmar geração do bundle sem erro.
- [x] Remover Axios e usar `fetch` nativo.
- [x] Executar `npm audit --omit=dev`.
- [x] Confirmar 0 vulnerabilidades de produção.
- [x] Atualizar documentação da interface.
- [x] Documentar configuração de `VITE_API_URL`.
- [ ] Testar cadastro e login no navegador.
- [ ] Testar criação, edição e exclusão no navegador.
- [ ] Testar favoritos com duas contas.
- [ ] Testar filtros, ordenação e paginação.
- [ ] Testar responsividade em celular e desktop.
- [ ] Anexar capturas ou vídeo ao Trello.
- [ ] Configurar secret `VITE_API_URL` no GitHub.
- [ ] Publicar no GitHub Pages.
- [ ] Janayna criar o commit de QA após revisão real.

---

# Distribuição resumida dos 16 cartões obrigatórios

| Integrante | API | UI | Total obrigatório |
|---|---:|---:|---:|
| Mara Rakel | API-01, API-05 | UI-01, UI-02 | 4 |
| F. Silva | API-02, API-03 | UI-04, UI-05 | 4 |
| Augusto Campos | API-04, API-07 | UI-03, UI-06 | 4 |
| Janayna Nascimento | API-06, API-08 | UI-07, UI-08 | 4 |

Os cartões `API-QA-01` e `UI-QA-01` são adicionais e consolidam testes, evidências e deploy.

# Ordem recomendada para montar no Trello

1. Criar os dois quadros.
2. Convidar os quatro integrantes pelos e-mails autorizados.
3. Criar as sete listas em cada quadro.
4. Criar as etiquetas padronizadas.
5. Criar e fixar o cartão `Definition of Done`.
6. Copiar cada cartão para a lista da sprint indicada.
7. Adicionar responsável e revisor.
8. Configurar os prazos.
9. Marcar como concluídos somente os itens técnicos já verificados.
10. Deixar revisão, evidência, commit e deploy desmarcados até serem realmente feitos.
11. Após revisão e commit real, mover o cartão para `✅ Concluído oficialmente`.
