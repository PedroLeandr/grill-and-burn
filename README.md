# Grill and Bun

Landing page para a **Grill and Bun**, hamburgueria artesanal. Site em página única com hero, menu, secção "sobre nós", horário e contactos.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4

## Começar

Instala as dependências e arranca o servidor de desenvolvimento:

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) no browser.

## Scripts

| Comando         | Descrição                          |
| --------------- | ----------------------------------- |
| `npm run dev`   | Inicia o servidor de desenvolvimento |
| `npm run build` | Cria a build de produção            |
| `npm run start` | Serve a build de produção           |
| `npm run lint`  | Corre o ESLint                      |

## Estrutura

```
src/
  app/            # Rotas (App Router), layout e página principal
  components/     # Componentes reutilizáveis (ex: Navbar)
public/           # Imagens e assets estáticos
```
