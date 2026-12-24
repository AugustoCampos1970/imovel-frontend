# Rotina do projeto — ImóvelFácil

## Validação de autores (obrigatória antes de commit/push)

O pipeline `.github/workflows/validar-autores.yml` e o hook `.githooks/pre-commit`
rejeitam commits de e-mails fora da lista autorizada (exemplo de e-mail não
autorizado: `exemplo@naoexiste.invalid`).

E-mails autorizados:

- Janayna Nascimento — janayna.nasc2022@gmail.com
- F. Silva — fsilvasmbg@gmail.com
- Mara Rakel — mara.rakel2016@outlook.com
- Augusto Campos — 1977campos7@gmail.com

Rotina do agente:

1. Garantir o hook local: `git config core.hooksPath .githooks`.
2. Confirmar que `git config user.email` pertence à lista acima.
3. Validar commits locais com `git log --format='%h %ae %ce %s' -n 10`.
4. Nunca commitar com e-mail fora da lista.
5. Após alterações: rodar o build do frontend e os testes da API quando aplicável.

## Estrutura

- `frontend/` — React + Vite + Tailwind (cliente HTTP central em `src/api.js`).
- `imovel-backend/` — FastAPI + SQLAlchemy (entrypoint `imovel-backend/main.py`).

## Comandos úteis

Backend:

```powershell
cd imovel-backend
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
python testes_api.py
```

Frontend:

```powershell
cd frontend
npm install
npm run build
npm run dev
```
