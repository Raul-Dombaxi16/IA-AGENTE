# Rarvis — como executar

## 1) Frontend (React + Vite)

```bash
cd Chat-Rarvis
npm install
cp .env.example .env
npm run dev
```

Abre o endereço que o Vite mostrar (normalmente http://localhost:5173).

## 2) Backend (API)

Abre outro terminal:

```bash
cd backend
npm install
cp .env.example .env
```

Edita `backend/.env` e substitui `coloca_a_tua_chave_xai_aqui` pela tua chave da xAI. Não publiques nem partilhes essa chave.

Depois:

```bash
npm run dev
```

A API fica em http://localhost:3002 e recebe perguntas em `/api/resposta/perguntar`.

## Notas
- Mantém os dois terminais abertos: um para Vite e outro para o backend.
- O `.env` real não está incluído no ZIP por segurança. Cria-o a partir de `.env.example`.
- O backend usa a API da xAI/Grok; uma chave válida e acesso à API são necessários para receber respostas reais.
