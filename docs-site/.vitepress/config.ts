import { defineConfig } from 'vitepress';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

// Markdown lives outside the docs-site/ folder (at ../docs/guides). When
// Rollup tries to resolve `vue` from there it walks up the tree and never
// reaches docs-site/node_modules. We force the resolution explicitly so a
// single Vue install (here in docs-site/) wins.
const __dirname = dirname(fileURLToPath(import.meta.url));
const vuePkgRoot = resolve(__dirname, '../node_modules/vue');

// VitePress site for Project Manager.
//
// `srcDir` points at the existing `docs/guides/` tree so we don't duplicate
// content. The site is deployed to GitHub Pages at
// https://jason660519.github.io/Project-Manager/ — the `base` MUST match the
// repo name path (`/Project-Manager/`) or every internal link will 404.
//
// Sources outside docs/guides/ (docs/product/, docs/architecture/,
// docs/engineering/) are NEVER pulled in — those are internal-only per
// CLAUDE.md's bilingual / classification governance.

export default defineConfig({
  title: 'Project Manager',
  description:
    'Context-aware engineering dashboard for cross-project orchestration, dispatching work to local IDEs and AI agents through a Tauri desktop shell.',
  base: '/Project-Manager/',
  srcDir: '../docs/guides',
  cleanUrls: true,
  lastUpdated: true,
  ignoreDeadLinks: true,

  themeConfig: {
    nav: [
      { text: 'Getting Started', link: '/getting-started' },
      { text: 'Showcase', link: '/showcase' },
      { text: 'Features', link: '/features/xmux' },
      { text: 'Solutions', link: '/solutions/' },
      { text: 'Standards', link: '/standards/' },
      { text: 'GitHub', link: 'https://github.com/jason660519/Project-Manager' },
    ],

    sidebar: [
      {
        text: 'Overview',
        items: [
          { text: 'Getting Started', link: '/getting-started' },
          { text: 'Product Showcase', link: '/showcase' },
        ],
      },
      {
        text: 'Pain points & solutions',
        items: [
          { text: 'Overview', link: '/solutions/' },
          { text: 'Fragmented tools → One control surface', link: '/solutions/fragmented-tools' },
          { text: 'Multi-project multitasking', link: '/solutions/multi-project-multi-task' },
          { text: 'Prompt context automation', link: '/solutions/prompt-context-automation' },
          { text: 'Live agent observability', link: '/solutions/live-agent-observability' },
          { text: 'Coordinator + AI Agents framework', link: '/solutions/coordinator-agent-framework' },
          { text: 'Real-time voice (ASR + TTS)', link: '/solutions/realtime-voice-asr-tts' },
        ],
      },
      {
        text: 'Project view',
        items: [
          { text: 'Project Progress Dashboard', link: '/features/dashboard' },
          { text: 'Features', link: '/features/feature-management' },
          { text: 'AI Engineers', link: '/features/engineers' },
        ],
      },
      {
        text: 'Workspaces',
        items: [
          { text: 'xmux Workspace', link: '/features/xmux' },
          { text: 'Workstation Layout', link: '/features/workstation' },
        ],
      },
      {
        text: 'Dispatch & execution',
        items: [
          { text: 'Dispatch', link: '/features/dispatch' },
          { text: 'Sessions', link: '/features/sessions' },
          { text: 'Channels', link: '/features/channels' },
          { text: 'Cron Jobs', link: '/features/cron-jobs' },
          { text: 'Logs', link: '/features/logs' },
        ],
      },
      {
        text: 'Configuration',
        items: [
          { text: 'Settings', link: '/features/settings' },
          { text: 'Integrations Hub', link: '/features/integrations-hub' },
          { text: 'Keys', link: '/features/keys' },
          { text: 'Company Standards', link: '/features/company-standards' },
        ],
      },
      {
        text: 'Company standards',
        items: [
          { text: 'Standards Index', link: '/standards/' },
          { text: 'Multilingual Interface Architecture', link: '/standards/multilingual-interface-architecture' },
          { text: 'Update Governance', link: '/standards/standards-update-governance' },
          { text: 'Industry Practices', link: '/standards/industry-localization-practices' },
        ],
      },
      {
        text: 'Assistance',
        items: [
          { text: 'AI Assistant', link: '/features/chat' },
          { text: 'Documentation Hub', link: '/features/documentation' },
        ],
      },
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/jason660519/Project-Manager' },
    ],

    editLink: {
      pattern:
        'https://github.com/jason660519/Project-Manager/edit/main/docs/guides/:path',
      text: 'Edit this page on GitHub',
    },

    footer: {
      message: 'Business Source License 1.1 (BSL 1.1) Licensed',
      copyright: '© Project Manager contributors',
    },

    search: {
      provider: 'local',
    },
  },

  vite: {
    resolve: {
      alias: {
        vue: vuePkgRoot,
        'vue/server-renderer': resolve(vuePkgRoot, 'server-renderer'),
      },
    },
    // VitePress's generated SSR chunks use CJS-style default imports on
    // pure-ESM packages (entities, estree-walker, …). Strict ESM on Node 22+
    // rejects those defaults. Inlining everything in the SSR bundle removes
    // the externalised imports entirely so the strictness never trips.
    ssr: {
      noExternal: true,
    },
    // PostCSS walks up from each source file looking for a config. Without
    // this override it finds the root project's postcss.config.cjs (which
    // references tailwindcss). That works locally because the root has
    // tailwindcss installed, but CI only installs docs-site/ deps — making
    // CI fail with "Cannot find module 'tailwindcss'". Disable postcss here
    // since the docs site doesn't use Tailwind.
    css: {
      postcss: {
        plugins: [],
      },
    },
  },
});
