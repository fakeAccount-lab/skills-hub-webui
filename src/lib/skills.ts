import type { SkillHubIndex, Skill } from './types';

const SKILLS_HUB_REPO = 'fakeAccount-lab/skills-hub';
const SKILLS_HUB_BRANCH = 'main';
const INDEX_JSON_PATH = '.skills-hub/index.json';

/**
 * Fetch skills index from GitHub repository
 */
export async function fetchSkillsIndex(): Promise<SkillHubIndex | null> {
  try {
    const url = `https://raw.githubusercontent.com/${SKILLS_HUB_REPO}/${SKILLS_HUB_BRANCH}/${INDEX_JSON_PATH}`;
    const response = await fetch(url);

    if (!response.ok) {
      console.warn(`Failed to fetch skills index: ${response.status} ${response.statusText}`);
      return null;
    }

    const data: SkillHubIndex = await response.json();

    // Validate index structure
    if (!data.skills || !Array.isArray(data.skills)) {
      console.warn('Invalid skills index: missing or invalid skills array');
      return null;
    }

    return data;
  } catch (error) {
    console.error('Error fetching skills index:', error);
    return null;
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
    return [];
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
