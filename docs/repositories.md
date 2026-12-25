# Joe Visual Storyteller — External GitHub repositories

The available project files and conversations identify no external portfolio template or starter repository. The following projects supply the site’s components, build tools and deployment workflows.

## Application and build

The [manifest](../package.json) defines the direct packages and scripts. The [lockfile](../package-lock.json) records resolved versions.

| Repository | Role |
| --- | --- |
| [facebook/react](https://github.com/facebook/react) | React components and browser rendering through React DOM |
| [nodejs/node](https://github.com/nodejs/node) | Runtime for the build and lint commands |
| [microsoft/TypeScript](https://github.com/microsoft/TypeScript) | Type checking with `tsc -b` |
| [DefinitelyTyped/DefinitelyTyped](https://github.com/DefinitelyTyped/DefinitelyTyped) | React and React DOM type declarations |
| [vitejs/vite](https://github.com/vitejs/vite) | Development server and production bundle |
| [vitejs/vite-plugin-react](https://github.com/vitejs/vite-plugin-react) | React integration for Vite |
| [eslint/eslint](https://github.com/eslint/eslint) | ESLint and the `@eslint/js` rules |
| [typescript-eslint/typescript-eslint](https://github.com/typescript-eslint/typescript-eslint) | TypeScript linting |
| [isaacs/minimatch](https://github.com/isaacs/minimatch) | Dependency override in the manifest |

## GitHub Pages

[The workflow](../.github/workflows/ci.yml) uses [actions/checkout](https://github.com/actions/checkout) and [actions/setup-node](https://github.com/actions/setup-node) to prepare the build. It packages the site with [actions/upload-pages-artifact](https://github.com/actions/upload-pages-artifact) and publishes it with [actions/deploy-pages](https://github.com/actions/deploy-pages).
