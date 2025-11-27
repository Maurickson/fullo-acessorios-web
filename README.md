# Fullô Acessórios — Frontend

Site de vitrine para **Fullô Acessórios**, construído com **React**, **Vite** e **Tailwind CSS**.
Projeto front-end responsivo com layout minimalista e foco em experiência de produto.

---

## Demo (local)

Para rodar localmente:

```bash
# instalar dependências
npm install

# rodar em modo dev
npm run dev

# build para produção
npm run build
```

Abra `http://localhost:5173` (ou a porta mostrada pelo Vite).

---

## Tecnologias

- React (JSX)
- Vite (bundler rápido)
- Tailwind CSS (estilização utilitária)
- Lucide Icons
- React Router DOM

---

## Estrutura do projeto (resumo)

```
src/
  assets/                # imagens (logo, produtos)
  components/            # Header, Footer, Botões, etc.
  context/               # (opcional) contextos
  pages/
    Home/
    Cadastro/
  App.jsx
  main.jsx
  index.css
```

---

## Como publicar no GitHub (resumo)

1. Crie um repositório em github.com (ex: `fullo-acessorios-web`).
2. No diretório do projeto:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/fullo-acessorios-web.git
git push -u origin main
```

Ou use `gh repo create fullo-acessorios-web --public --source=. --remote=origin --push`.

---

## Boas práticas e dicas

- Mantenha imagens otimizadas (WebP ou PNG otimizadas).
- Use `.env` para chaves e não faça commit delas.
- Use branches temáticas (`feature/header`, `fix/ui`) e PRs.
- Adicione CI/CD (ex: GitHub Actions) quando for publicar em produção.

---

## Licença

MIT © [Maurickson Xavier]

---

## Contato

Se quiser colaborar ou revisar o front-end, me envie uma mensagem: [mauricksonxavier@gmail.com]
