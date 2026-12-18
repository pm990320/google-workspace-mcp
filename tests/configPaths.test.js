// tests/configPaths.test.js
import { describe, it, expect, vi, beforeAll } from 'vitest';
import path from 'path';

// Path resolution reads the environment and never calls the Google API.
vi.mock('googleapis', () => ({ google: {} }));

describe('GOOGLE_MCP_CONFIG_DIR', () => {
  let accounts;
  beforeAll(async () => {
    vi.stubEnv('GOOGLE_MCP_CONFIG_DIR', '/srv/google-mcp');
    accounts = await import('../dist/accounts.js?configdir');
  });

  it('moves the config directory', () => {
    expect(accounts.getConfigDir()).toBe(path.resolve('/srv/google-mcp'));
    expect(accounts.getCredentialsPath()).toBe(path.join('/srv/google-mcp', 'credentials.json'));
  });

  it('resolves relative stored paths against the config directory and keeps absolute ones', () => {
    expect(accounts.resolveConfigPath('tokens/a.json')).toBe('/srv/google-mcp/tokens/a.json');
    expect(accounts.resolveConfigPath('/abs/a.json')).toBe('/abs/a.json');
  });
});
