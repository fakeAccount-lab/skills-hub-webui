// Type definitions for Skills Hub Web UI

export interface SkillHubIndex {
  version: string;
  skills: SkillHubEntry[];
}

export interface SkillHubEntry {
  name: string;
  description: string;
  path: string;
}

export interface Skill extends SkillHubEntry {
  repository?: string;
  stars?: number;
  tags?: string[];
  lastUpdated?: string;
}

export interface Agent {
  name: string;
  displayName: string;
  installCommand?: string;
}

export const SUPPORTED_AGENTS: Agent[] = [
  {
    name: 'openclaw',
    displayName: 'OpenClaw',
    installCommand: 'skill-installer install {skill-name} --agent openclaw'
  },
  {
    name: 'claude-code',
    displayName: 'Claude Code',
    installCommand: 'skill-installer install {skill-name} --agent claude-code'
  },
  {
    name: 'codex',
    displayName: 'Codex',
    installCommand: 'skill-installer install {skill-name} --agent codex'
  },
  {
    name: 'cursor',
    displayName: 'Cursor',
    installCommand: 'skill-installer install {skill-name} --agent cursor'
  },
  {
    name: 'opencode',
    displayName: 'OpenCode',
    installCommand: 'skill-installer install {skill-name} --agent opencode'
  }
];
