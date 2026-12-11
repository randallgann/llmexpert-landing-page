# llmexpert.io landing page

The public site for [llmexpert.io](https://llmexpert.io): the homepage, docs,
changelog, and the privacy and terms pages.

It is a Next.js site exported as static HTML and served by nginx. The API and
dashboard live in a separate repo,
[rag-widget](https://github.com/randallgann/rag-widget).

## Stack

- Next.js (static export), React, TypeScript
- Tailwind CSS and shadcn/ui components
- pnpm
- nginx in a small Docker image for production

## Layout

| Path | What is there |
|---|---|
| `app/` | Pages and the root layout |
| `components/` | Page sections (hero, pricing, FAQ, contact) and UI parts |
| `public/` | Images and static files |
| `functions/` | A small cloud function that sends contact form email |
| `nginx.conf`, `Dockerfile` | The production image |

## Running it

```bash
pnpm install
pnpm dev      # local dev server
pnpm build    # static export to out/
```

The sample chat on the homepage loads the widget from the live API, so it
needs network access to llmexpert.io.

## License

MIT. See [LICENSE](LICENSE).
