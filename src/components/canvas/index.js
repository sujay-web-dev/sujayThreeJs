import { lazy } from "react";

// 3D is split into its own chunks: three.js is only downloaded after the page
// has loaded, and never for reduced-motion / data-saver visitors.
export const WorldCanvas = lazy(() => import("./World"));
export const PhraseModelCanvas = lazy(() => import("./PhraseModels"));
