import type { SkillHubIndex, Skill } from './types';

const SKILLS_HUB_REPO = 'fakeAccount-lab/skills-hub';
const SKILLS_HUB_BRANCH = 'main';
const INDEX_JSON_PATH = '.skills-hub/index.json';

// Fallback skills data for testing/demo purposes
const FALLBACK_SKILLS: SkillHubIndex = {
  version: '1.0.0',
  skills: [
    {
      name: 'weather',
      description: '天气查询技能，支持查询当前天气和天气预报',
      path: 'skills/weather'
    },
    {
      name: 'git-helper',
      description: 'Git 操作指南，提供常用 Git 命令的使用说明和示例',
      path: 'skills/git-helper'
    },
    {
      name: 'code-review',
      description: '代码审查技能，帮助进行代码质量检查和改进建议',
      path: 'skills/code-review'
    }
  ]
};

/**
 * Fetch skills index from GitHub repository
 */
export async function fetchSkillsIndex(): Promise<SkillHubIndex | null> {
  try {
    const url = `https://raw.githubusercontent.com/${SKILLS_HUB_REPO}/${SKILLS_HUB_BRANCH}/${INDEX_JSON_PATH}`;
    console.log('Fetching skills from:', url);

    const response = await fetch(url, {
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      console.warn(`Failed to fetch skills index: ${response.status} ${response.statusText}`);
      console.warn('Using fallback data instead');
      return FALLBACK_SKILLS;
    }

    const data: SkillHubIndex = await response.json();
    console.log('Fetched skills index:', JSON.stringify(data, null, 2));

    // Validate index structure
    if (!data.skills || !Array.isArray(data.skills)) {
      console.warn('Invalid skills index: missing or invalid skills array');
      console.warn('Using fallback data instead');
      return FALLBACK_SKILLS;
    }

    console.log(`Successfully fetched ${data.skills.length} skills`);
    return data;
  } catch (error) {
    console.error('Error fetching skills index:', error);
    console.warn('Using fallback data instead');
    return FALLBACK_SKILLS;
  }
}

/**
 * Fetch skill metadata from SKILL.md file
 */
export async function fetchSkillMetadata(skillPath: string): Promise<string | null> {
  try {
    const url = `https://raw.githubusercontent.com/${SKILLS_HUB_REPO}/${SKILLS_HUB_BRANCH}/${skillPath}/SKILL.md`;
    const response = await fetch(url);

    if (!response.ok) {
      console.warn(`Failed to fetch skill metadata: ${response.status} ${response.statusText}`);
      return null;
    }

    return await response.text();
  } catch (error) {
    console.error('Error fetching skill metadata:', error);
    return null;
  }
}

/**
 * Enrich skills with additional metadata
 */
export async function enrichSkills(skills: SkillHubIndex): Promise<Skill[]> {
  // For now, just return the basic skills with repository info
  // In the future, we could fetch additional metadata like stars, tags, etc.
  return skills.skills.map(skill => ({
    ...skill,
    repository: `https://github.com/${SKILLS_HUB_REPO}/tree/main/${skill.path}`,
    lastUpdated: new Date().toISOString() // Placeholder
  }));
}

/**
 * Get skills with metadata
 */
export async function getSkills(): Promise<Skill[]> {
  const index = await fetchSkillsIndex();

  if (!index) {
    console.warn('No skills index available, using fallback data');
    return enrichSkills(FALLBACK_SKILLS);
  }

  return enrichSkills(index);
}

/**
 * Get skill by name
 */
export async function getSkillByName(name: string): Promise<Skill | null> {
  const skills = await getSkills();
  return skills.find(skill => skill.name === name) || null;
}

/**
 * Get skill metadata content
 */
export async function getSkillMetadata(skillPath: string): Promise<string> {
  const content = await fetchSkillMetadata(skillPath);
  return content || 'No metadata available';
}
