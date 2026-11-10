import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

// `next dev` and `next build` must not share a build folder, otherwise the dev
// server crashes with "Cannot find module './682.js'" after a production build.
export default function config(phase) {
  return {
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
  };
}
