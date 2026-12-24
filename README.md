<h1 align="center">
  <img src="public/og/home.png" alt="2027 made of yellow, blue and red dots above “La próxima comunidad todavía no tiene nombre”" width="1200">
</h1>

<p align="center">The ReactJS Colombia website: featured talks from its meetups in Medellín since 2017, and the first news of the community that comes next.</p>

The site lives at `react.santi020k.com`, with Spanish at `/` and English at `/en/`. It is a static
[Astro](https://astro.build/) site built with [Lumen](https://lumen.santi020k.com/).

## Run it

Use the Node.js version in `.node-version` and the pnpm version in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm exec tilde install
pnpm run test:e2e:install
pnpm run hooks:install
pnpm run dev
```

No secrets are needed.

## Change the content

| What                                      | Where                 |
| ----------------------------------------- | --------------------- |
| Texts in both languages                   | `src/content.ts`      |
| Featured talks, organizers and supporters | `src/data/meetups.ts` |
| Photos of the two main organizers         | `src/assets/people/`  |
| Member count and links                    | `src/site.config.ts`  |

The hero draws one dot for each member of the Meetup group, so `members.count` changes the picture as
well as the text. Update `checkedOn` with it. Each flag beside the featured talks draws one
dot per sign-up.

### When the new community has a name

1. Update `hero`, `next` and `close` in `src/content.ts`, in both languages.
2. If the year changes, edit `scripts/generate-shapes.mjs` and run `pnpm run generate:shapes`.
3. Run `pnpm run generate:og` and commit the images in `public/og/`.

## Where the facts come from

The featured talks come from the public event pages of the
[Meetup group](https://www.meetup.com/react-js-medellin/), read on December 24, 2026. Sign-ups are
the attendees Meetup shows, not a count at the door. Two listed events are left out because they never
took place: January 17, 2018 was cancelled and October 16, 2019 moved to November 6. Organizers are the
people those pages name as hosts, because Meetup shows its list of leaders only to members.

## Design

The look comes from the community's [Instagram](https://www.instagram.com/reactjscolombia/) posters: a
near-black ground with faint dots, the Colombian flag, Archivo at its widest and heaviest for titles,
and Alata for the rest.

The hero opens on the atom of the logo. Its dots leave the orbits and settle as 2027 in about three
seconds. Visitors who ask for less motion, or browse without JavaScript, see the finished year.

The years since 2021 stay in view and the first ones unfold on request. `src/lib/open-target.ts` opens them
for links that lead inside.

## Checks

```sh
pnpm run quality
pnpm run lighthouse
```

Quality runs Pawl, Astro's type check, Astro Doctor, Knip, Tilde, the dependency audit, the unit tests, a
fresh build with its metadata audit, and Playwright on Chromium and mobile WebKit. Lighthouse needs a
build and Chrome.

## Deployment

[Deploy Web](.github/workflows/deploy-web.yml) publishes `dist/` to Cloudflare Pages when `main` changes
the website. It needs, once:

1. A Cloudflare Pages project named `react-js-colombia` with the domain `react.santi020k.com`. Use the
   repository variable `CLOUDFLARE_PAGES_PROJECT_NAME` for a different name.
2. A GitHub environment named `production`, limited to `main`.
3. `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` in Doppler under `react-js-colombia/prd`, synced to
   that environment. Limit the token to editing Cloudflare Pages.

## License

The source is public for reference only. See [LICENSE](LICENSE).
