# Reeodev
For your design and development references.

## Content
- General design references with web development.  
- Over 500 related libraries / sites covered.  
- Frequently update.  

## Future content
- [x] Site deploy
- [x] Content update
- [x] Compoments tools

## Road map
- [x] Support ts
- [x] docusaurus to nextra
- [x] Nextra to Fumadocs
- [ ] Coming editor recommendations tag and monthly options 

## Development

Use Node.js 24 and Yarn 1.22.22.

```sh
corepack enable
yarn install --frozen-lockfile
yarn dev
```

Resource articles and sidebar ordering are under `content/resources`. Folder and file names form the public URLs, including their casing.

Run `yarn typecheck` to check TypeScript. Run `yarn build` (or `yarn export`) to produce the static site in `out/`, then use `yarn start` to preview it. The workflow publishes that directory to `gh-pages` after a successful build on `main`.

[Reeodev website](https://reeodev.github.io)
