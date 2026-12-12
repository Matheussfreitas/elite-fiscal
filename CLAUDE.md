# Elite Fiscal — guia do projeto

Landing pages da Mentoria Elite Fiscal (Wyllo Marques). SPA em React 19 + Vite + TypeScript `strict` + react-router 7 + Tailwind CSS v4. Deploy na Vercel (`vercel.json` faz o SPA fallback).

## Comandos (yarn — nunca npm)

```bash
yarn dev         # desenvolvimento
yarn typecheck   # tsc -b
yarn build       # typecheck + build (rode antes de dar algo como pronto)
yarn add <pkg>   # dependência nova (atualiza yarn.lock; não gere package-lock.json)
```

## Estrutura

```
src/
  design-system/        # ÚNICA fonte de estilo
    theme.css           # tokens Tailwind (@theme): cores, fonte, escala de texto, espaçamento, utilitários
    components/         # Layout, Typography, Button, Surface, Data, Form, Brand, Img, Reveal, Rich, icons
    lib/cn.ts           # cn() = clsx + tailwind-merge (já conhece os tokens customizados)
    index.ts            # barrel: importe sempre de '../design-system'
  styles/global.css     # @import tailwindcss + theme + reset. Único CSS do app
  components/           # seções específicas de página, por pasta (home/, black-friday/, promo/) + SiteFooter
  pages/                # uma página por rota (Home, BlackFriday, BlackFridayPromo, Lancamento)
  data/                 # TODO texto/config: content.ts, blackFriday.ts, lancamento.ts, site.ts, images.ts
  hooks/                # hooks de app (useCountdown, useMetaPageView)
  lib/                  # utilitários de app (leads.ts: planilha + eventos de Lead)
public/images/          # imagens servidas (/images/...), por pasta: brand/, home/, lancamento/…
public/favicon.*        # favicons (ficam na raiz de public/)
```

## Regras do design system

- **Não crie arquivos `.css`** nem `style={{}}` para cor/tamanho. Estilo = classes Tailwind com tokens do `theme.css`.
- **Sem hex/rgb arbitrário** (`bg-[#123456]`) em componentes. Faltou uma cor? Adicione o token em `theme.css`.
- Use os componentes antes de escrever markup novo:
  - Layout: `Section` (tone `base|deep|raised|ground|glow|light`, `bordered`, `spacing`, `container`), `Container`, `Stack`.
  - Texto: `Eyebrow`, `Heading` (size `hero|1|2|3`, caixa alta por padrão; `caps={false}` para frases longas/nomes), `Accent`, `Text` (variant `lead|support|body|small|note|caption`, aceita `html` de `src/data`).
  - Ações/forms: `Button` (`variant primary|ghost|dark`, `size`, `block`; com `href` vira link, `external` abre em nova aba), `Field`, `Input`, `LeadForm`.
  - Superfícies: `Card` (tone `raised|subtle|featured|light`), `Badge`, `IconCircle`.
  - Dados: `DateBadge`, `Countdown`, `Stat`, `NumberedList`, `CheckList`.
  - Marca: `Logo`, `BrandMark`, `Seta`, `Footer`; mídia: `Img` (placeholder automático), `Reveal` (fade-in; `as={Card}` funciona).
- Cores semânticas: use `text-fg`, `text-fg-muted`, `text-fg-subtle`, `text-accent`, `border-border`. Elas se invertem sozinhas em `tone-light` (seções/cards claros). Paleta crua (`navy-*`, `gold-*`) só quando a cor não deve mudar com o fundo.
- Escala de texto: `text-hero`, `text-title-1|2|3`, `text-lead`, `text-body`, `text-eyebrow`, `text-note`, `text-caption`, `text-number`. Espaços: `px-gutter`, `py-section`, `py-section-sm`, `max-w-page|narrow|text`.
- Padrão visual novo e reutilizável → crie/estenda um componente em `src/design-system/components/` (com `cva` para variantes, `className` mesclado por `cn`) e exporte no `index.ts`. Peça usada por uma página só → `src/components/<pagina>/`.
- Identidade: navy (`navy-900` base) + dourado (`gold-500`, gradiente `bg-gradient-gold`), fonte única `font-brand` (Futura PT → Jost).

## Conteúdo e páginas

- Textos, links, datas e preços ficam em `src/data/*.ts`, nunca fixos nos componentes. Copy em pt-BR com acentuação correta.
- HTML simples em dados (`<strong>`, `<b>`, `<code>`, `{var}`) é renderizado com `Text html=` / `Rich`; só para conteúdo nosso, nunca input de usuário.
- Imagens: arquivo `.webp` em `public/images/<pagina>/` (marca em `brand/`), registro em `src/data/images.ts` (`src: null` mostra placeholder com as dimensões).
- Nova página: dados em `src/data/<pagina>.ts` → página em `src/pages/` usando o DS → rota em `src/App.tsx` → `<SiteFooter />` no fim → linha na tabela do README.
- Rodapé é único (`SiteFooter`, dados em `src/data/site.ts`); não crie rodapés por página.
- CTAs que voltam ao formulário: `window.scrollTo({ top: 0, behavior: 'smooth' })` e foco com `preventScroll`. Não use `scrollIntoView` (rola containers com overflow e quebra o header) e prefira `overflow-clip` a `overflow-hidden` em wrappers.

## Antes de publicar

Placeholders conhecidos: `[PLATAFORMA DA LIVE]` (lancamento.ts); preços/datas/cupom da Black Friday (blackFriday.ts); `thanksUrl: null` (lancamento.ts) = link do grupo de WhatsApp ainda não definido; `leadEndpoint: null` (blackFriday.ts) = formulário não envia nada.

## Commits

- Sempre `git commit -m "<mensagem curta>"`: uma linha, em inglês, no formato `tipo: descrição` (`feat`, `fix`, `refactor`, `chore`, `docs`).
- **Não** adicione `Co-Authored-By`, rodapé de autoria do Claude nem corpo na mensagem.
- Separe commits por assunto; não inclua `.vscode/` nem arquivos de referência de design soltos na raiz.
