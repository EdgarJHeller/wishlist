# Wunschliste

A minimalist wish list app. Create a list, share the link with friends and family, and they tick off what they plan to give, so nobody gives the same gift twice. The interface is in German.

## How it works

- **Create a list** with a title and a theme (birthday or Christmas). No accounts.
- Every list has two links:
  - a **public link** (`/<code>`) to view the list and tick items
  - a **private edit link** (`/<code>?key=<key>`) to rename the list and add or delete wishes
- The owner does not see which items were ticked, so gifts stay a surprise.
- Lists are deleted automatically after 90 days without changes.

## Stack

- [Next.js](https://nextjs.org) (App Router, server actions)
- [Upstash Redis](https://upstash.com) (each list is one JSON value)
- Deployed on [Vercel](https://vercel.com)

## Run it yourself

1. Create a free Upstash Redis database.
2. Copy `.env.example` to `.env.local` and fill in the values.
3. Install and start:

```bash
npm install
npm run dev
```

For deployment, import the repo on Vercel and set the same variables there.

### Environment variables

| Variable | Purpose |
|---|---|
| `UPSTASH_REDIS_REST_URL` | Upstash REST URL |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash REST token |
| `IMPRESSUM_NAME`, `IMPRESSUM_STREET`, `IMPRESSUM_CITY`, `IMPRESSUM_EMAIL` | Provider details shown on the Impressum and privacy pages |

The legal pages (Impressum, Datenschutz) are German templates written for one specific setup. If you run your own instance, adapt them to your situation and have them checked.

## Credits

The gift icon is from [Noto Emoji](https://github.com/googlefonts/noto-emoji) (Apache 2.0).

## License

MIT