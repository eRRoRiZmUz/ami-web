# Ami web

Ami-гийн бүтээгдэхүүнүүдийн вэб. Одоогоор [Ami Terminal](https://github.com/eRRoRiZmUz/ami-terminal), [Ami Browser](https://github.com/eRRoRiZmUz/ami-browser)-ийг танилцуулна. Монгол, англи хэлтэй.

The website of Ami's products. For now it presents [Ami Terminal](https://github.com/eRRoRiZmUz/ami-terminal) and [Ami Browser](https://github.com/eRRoRiZmUz/ami-browser), in Mongolian and English.

```sh
npm install
npm run dev
npm run build
```

A push to `main` publishes the site. When a new version of the terminal is released, change `VERSION` (or `BROWSER_VERSION` for the browser) in `src/main.ts`.

MIT, see [LICENSE](LICENSE). The orb in `src/orb` comes from [OpenUltron](https://github.com/codeWithNitish01/OpenUltron) under the Apache License 2.0, see [licenses](licenses). The fonts, Exo 2 and Onest, are under the SIL Open Font License, with the licences in `public/fonts`.
