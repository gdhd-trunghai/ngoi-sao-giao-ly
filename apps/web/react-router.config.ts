import type { Config } from '@react-router/dev/config';

import { staticPaths } from './app/demo/scenes';

export default {
  ssr: true,
  prerender: staticPaths,
  routeDiscovery: { mode: 'initial' },
} satisfies Config;
