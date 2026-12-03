// TypeScript 6 checks side-effect imports (`import 'x.css'`); Next.js only declares CSS modules,
// so declare plain stylesheet imports (e.g. from third-party packages) here.
declare module '*.css'
