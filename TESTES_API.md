# 🧪 Testes da API — Entrega 4

A suíte `imovel-backend/testes_api.py` executa 34 cenários contra a API em execução.

## Preparação

```powershell
cd "C:\Users\Sabino\Desktop\programa Augusto\imovel-backend"
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

## Terminal 1 — API

```powershell
python -m uvicorn main:app --reload --port 8000
```

Confirme:

```text
http://localhost:8000/api/health
http://localhost:8000/docs
```

Versão esperada: `1.2.0`.

## Terminal 2 — suíte

```powershell
python testes_api.py
```

Resultado esperado:

```text
RESULTADO: 34/34 testes passaram
TODOS OS TESTES PASSARAM
```

## Cobertura

| Grupo | Cenários principais |
|---|---|
| Saúde e busca | health, listagem, tipos, finalidade, banheiros, área e ordenação |
| Paginação | `limit`, `offset`, total, `has_next` e validação 422 |
| Autenticação | login, JWT, `/me`, cadastro, duplicidade e validações |
| Propriedade | criação autenticada, “meus anúncios” e bloqueio de outro usuário |
| Edição | PUT válido e payload vazio |
| Favoritos | autenticação, listagem, isolamento entre contas e remoção |
| Estatísticas | totais reais e agrupamento por tipo |
| Exclusão | autorização, exclusão lógica e 404 após desativação |

A suíte usa e limpa uma conta e um anúncio com identificador aleatório. Para uma validação totalmente isolada, defina `DATABASE_URL` para um arquivo SQLite temporário antes de iniciar a API.
