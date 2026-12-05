// tests/enabledTools.test.js
import { describe, it, expect } from 'vitest';
import { parseEnabledTools, createServerWithConfig } from '../dist/serverWrapper.js';
import { DEFAULT_PATH_SECURITY_CONFIG } from '../dist/securityHelpers.js';

describe('GOOGLE_MCP_ENABLED_TOOLS', () => {
  it('matches whole tool names only', () => {
    const re = parseEnabledTools('listCalendars|searchGmail');
    expect(re.test('listCalendars')).toBe(true);
    expect(re.test('searchGmail')).toBe(true);
    expect(re.test('listCalendarsExtra')).toBe(false);
    expect(parseEnabledTools('')).toBeUndefined();
    expect(parseEnabledTools(undefined)).toBeUndefined();
  });

  it('skips tools outside the allowlist', () => {
    const added = [];
    const server = { addTool: (t) => added.push(t.name) };
    createServerWithConfig(server, {
      readOnly: true,
      noThirdParty: false,
      pathSecurity: DEFAULT_PATH_SECURITY_CONFIG,
      enabledTools: parseEnabledTools('listCalendars'),
    });
    server.addTool({
      name: 'listCalendars',
      annotations: { readOnlyHint: true },
      execute: async () => '',
    });
    server.addTool({
      name: 'deleteFile',
      annotations: { readOnlyHint: false },
      execute: async () => '',
    });
    expect(added).toEqual(['listCalendars']);
  });
});
