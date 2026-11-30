import scenesData from '../data/scenes.json';

export const { publishedExample, scenes: demoScenes } = scenesData;

function scenePaths(scene: (typeof demoScenes)[number]) {
  return scene.pages.map(({ path }) => path);
}

export const staticPaths = [
  ...new Set([
    ...scenesData.extraStaticPaths,
    ...demoScenes.flatMap(scenePaths),
  ]),
];
