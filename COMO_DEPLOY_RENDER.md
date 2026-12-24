# Deploy da Entrega 4 — Render + GitHub Pages

## 1. Backend no Render

Use o repositório `imovel-backend` e o arquivo `render.yaml`.

| Campo | Valor |
|---|---|
| Runtime | Python |
| Build | `pip install -r requirements.txt` |
| Start | `uvicorn main:app --host 0.0.0.0 --port $PORT` |
| Health | `/api/health` |

## 2. Variáveis obrigatórias

```env
DATABASE_URL=postgresql+psycopg2://usuario:senha@host:5432/imovefacil
JWT_SECRET_KEY=segredo-longo-gerado-aleatoriamente
JWT_EXPIRE_SECONDS=86400
```

O `render.yaml` pode gerar `JWT_SECRET_KEY`, mas `DATABASE_URL` deve ser fornecida no painel. Não use SQLite para dados de produção, pois o disco do serviço é efêmero.

## 3. PostgreSQL/Supabase

Para banco novo, execute `imovel-backend/database.sql`. O schema atual usa IDs inteiros e corresponde aos modelos SQLAlchemy.

Se um banco recebeu a versão UUID antiga do script, faça backup e migre ou recrie as tabelas. Não misture o schema UUID antigo com a API atual.

As tabelas devem ser acessadas somente pelo backend; não exponha credenciais no frontend.

## 4. Validação do backend

Abra:

```text
https://SEU-SERVICO.onrender.com/api/health
https://SEU-SERVICO.onrender.com/docs
```

Esperado:

```json
{"status":"ok","version":"1.2.0"}
```

Teste cadastro, login e o botão Authorize do Swagger com o token Bearer.

## 5. Frontend no GitHub Pages

No repositório `imovel-frontend`, crie o secret:

```text
VITE_API_URL=https://SEU-SERVICO.onrender.com
```

Execute o workflow `deploy-frontend` ou envie um push autorizado para `main`.

## 6. Checklist final

- [ ] Health 1.2.0 responde.
- [ ] CORS aceita `https://augustocampos1970.github.io`.
- [ ] Cadastro e login funcionam.
- [ ] Token permite publicar e abrir “Meus anúncios”.
- [ ] Edição e exclusão funcionam.
- [ ] Favoritos são diferentes entre duas contas.
- [ ] Hero apresenta estatísticas reais.
- [ ] Paginação, ordenação e filtros consultam a API.
- [ ] Dados permanecem após reiniciar o serviço.

O primeiro acesso no plano gratuito pode demorar. A interface mostra uma mensagem de inicialização durante o cold start.
