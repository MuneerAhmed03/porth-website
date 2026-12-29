# Porth website

Next.js static site for [Porth](https://github.com/MuneerAhmed03/porth).

Use Node.js 22 or later. Run `npm ci` and `npm run dev` locally. Run `npm run build` to export the site to `out/`. Serve the exported files with `npm start`.

The browser and Android illustrations share a reading log in `public/blueprint.svg`. The Inter license is in `public/inter-license.txt`.

For browser checks, install Chromium with `npx playwright install chromium`, then run `node scripts/check.mjs https://porth.pages.dev` or pass a local server URL.

Production is a Cloudflare Pages direct upload project named `porth`. Publish the contents of `out/` to the main branch using the Pages API or `npx wrangler pages deploy out --project-name porth --branch main`. Git pushes alone do not redeploy it.

## License

This project is licensed under the [MIT License](LICENSE). Include the copyright and permission notice when redistributing copies or substantial portions of the software.

Third-party components retain their own licenses. The MIT license does not grant trademark rights to the Porth name or logo.
