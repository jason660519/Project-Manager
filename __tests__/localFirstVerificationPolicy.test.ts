import { readFileSync } from 'fs';
import { join } from 'path';
import { describe, expect, it } from 'vitest';

const REPO_ROOT = join(__dirname, '..');

function readRepoFile(relativePath: string): string {
  return readFileSync(join(REPO_ROOT, relativePath), 'utf-8');
}

describe('local-first verification policy', () => {
  it('auto-installs git hooks through the npm prepare lifecycle script', () => {
    const pkg = JSON.parse(readRepoFile('package.json')) as {
      scripts?: Record<string, string>;
    };
    const prepare = pkg.scripts?.prepare ?? '';

    expect(prepare).toContain('scripts/install-githooks.sh');
    expect(prepare).toContain('--auto');
    expect(pkg.scripts?.['githooks:install']).toContain('scripts/install-githooks.sh');

    const installer = readRepoFile('scripts/install-githooks.sh');
    expect(installer).toContain('git config core.hooksPath .githooks');
    expect(installer).toContain('CI');
    expect(installer).toContain('PM_SKIP_GITHOOKS_INSTALL');
    expect(installer).toContain('is-inside-work-tree');
  });

  it('pre-push runs full verify:baseline by default and keeps explicit escape hatches', () => {
    const hook = readRepoFile('.githooks/pre-push');

    expect(hook).toMatch(/npm run verify:baseline/);
    expect(hook).toContain('PM_PRE_PUSH_QUICK');
    expect(hook).toContain('PM_SKIP_PRE_PUSH_VERIFY');
    expect(hook).toContain('npm run verify:quick');
  });

  it('verify-baseline workflow is manual-only via workflow_dispatch', () => {
    const workflow = readRepoFile('.github/workflows/verify-baseline.yml');
    const lines = workflow.split(/\r?\n/);
    const onIndex = lines.findIndex((line) => /^on:\s*$/.test(line));
    expect(onIndex).toBeGreaterThanOrEqual(0);

    const triggerKeys: string[] = [];
    for (let index = onIndex + 1; index < lines.length; index += 1) {
      const line = lines[index];
      if (/^\S/.test(line)) break;
      const match = /^ {2}([A-Za-z_]+):/.exec(line);
      if (match) triggerKeys.push(match[1]);
    }

    expect(triggerKeys).toEqual(['workflow_dispatch']);
  });

  it('keeps deploy-docs workflow out of the local-first policy change', () => {
    const workflow = readRepoFile('.github/workflows/deploy-docs.yml');
    expect(workflow).toMatch(/^\s*push:/m);
    expect(workflow).toMatch(/^\s*workflow_dispatch:/m);
  });
});
