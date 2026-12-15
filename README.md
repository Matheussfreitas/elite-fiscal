# Elite Fiscal — React + Vite + TypeScript + Tailwind

Site da Mentoria Elite Fiscal (antes em WordPress/Elementor) em React 19 + Vite + TypeScript (`strict`) + Tailwind CSS v4.

```bash
yarn install
yarn dev        # desenvolvimento
yarn typecheck  # checagem de tipos (tsc -b)
yarn build      # typecheck + gera /dist
yarn preview    # serve o /dist
```

> O gerenciador de pacotes é o **yarn** (`yarn.lock`). Não use npm.

## Páginas

| Rota | O que é | Conteúdo |
| --- | --- | --- |
| `/` | Home (mentoria) | `src/data/content.ts` |
| `/black-friday` | Captação de leads para a abertura da Black Friday | `src/data/blackFriday.ts` (`EVENT`, `bf`) |
| `/black-friday/promo` | Oferta, cupom e planos | `src/data/blackFriday.ts` (`PROMO`, `promoText`) |
| `/lancamento` | Receita de Elite! — inscrição na live de lançamento | `src/data/lancamento.ts` (`LIVE`, `lancamento`) |
| `/ebook` | Download direto do e-book e redirect para a home | `src/data/ebook.ts` (`EBOOK`), PDF em `public/downloads/` |

As rotas são tratadas no navegador (react-router). O `vercel.json` devolve `index.html` em qualquer rota (SPA fallback).

### Antes de publicar
- **Black Friday** (`src/data/blackFriday.ts`): datas, preços, descontos, cupom, premiação, links de checkout, WhatsApp, `PROMO.phase` (`'cupom'` ou `'lote'`) e o formulário (`EVENT.leadEndpoint`/`EVENT.thanksUrl`).
- **Lançamento** (`src/data/lancamento.ts`): `[PLATAFORMA DA LIVE]` e o formulário (`LIVE.leadEndpoint`/`LIVE.thanksUrl`).
- Formulários com `leadEndpoint: null` só validam e mostram a confirmação: **nada é enviado**.

## Design system

Tudo que é visual vem de `src/design-system/` (tokens em `theme.css`, componentes em `components/`, importe de `src/design-system`). Veja as regras em [CLAUDE.md](CLAUDE.md).

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Textos, links e botão CTA da home | `src/data/content.ts` |
| Rodapé (parceiros, aviso legal, créditos) | `src/data/site.ts` |
| Imagens e placeholders | `src/data/images.ts` |
| Cores, fontes, tamanhos, espaçamentos | `src/design-system/theme.css` |
| Botão, card, formulário, rodapé… | `src/design-system/components/` |

## Trocar um placeholder por foto

1. Coloque o arquivo (de preferência `.webp`) na pasta da página em `public/images/`: `brand/` (marca), `home/`, `lancamento/`, `black-friday/`… (ex.: `public/images/black-friday/foto.webp`).
2. Em `src/data/images.ts`, troque `src: null` por `src: '/images/black-friday/foto.webp'`.

## Fonte

O original usa **Futura PT** (licença comercial, não incluída). Usamos **Jost** (Google Fonts, pesos 200–800) como substituta.
Para usar a Futura PT: adicione os arquivos em `public/fonts/` e declare o `@font-face` em `src/styles/global.css` — o token `--font-brand` já a prioriza.
