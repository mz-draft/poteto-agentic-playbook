/**
 * dsh-poteto-agentic-playbook: a DeepSeek Harness bundle that ships the
 * Poteto Agentic Playbook skill.
 *
 * Registers a skill provider over `.agents/skills/poteto-agentic-playbook/` in
 * this package. The same SKILL.md stays usable as a plain Agent Skill by other
 * hosts that follow the `.agents/skills/` convention.
 */

import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const PROVIDER = 'poteto-agentic-playbook'
const SKILL_NAME = 'poteto-agentic-playbook'
const SKILL_DIR = fileURLToPath(new URL('../.agents/skills/poteto-agentic-playbook/', import.meta.url))
const SKILL_FILE = join(SKILL_DIR, 'SKILL.md')
/** Same tier as a user-level skill: project roots (ranks 100/200) still win. */
const RANK = 400

/**
 * Parse the flat YAML frontmatter used by SKILL.md.
 * @param {string} raw SKILL.md text
 * @returns {{ fields: Record<string, string>, body: string }}
 */
function parseFrontmatter(raw) {
  const lines = raw.split(/\r?\n/)
  if (lines[0] !== '---') throw new Error(`${SKILL_FILE} has no YAML frontmatter`)
  const fields = {}
  let i = 1
  for (; i < lines.length && lines[i] !== '---'; i++) {
    const match = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(lines[i])
    if (match === null) throw new Error(`unparseable frontmatter line in ${SKILL_FILE}: "${lines[i]}"`)
    fields[match[1]] = match[2].replace(/^["']|["']$/g, '')
  }
  if (i >= lines.length) throw new Error(`frontmatter not closed in ${SKILL_FILE}`)
  return { fields, body: lines.slice(i + 1).join('\n').trim() }
}

/** Read and validate the packaged skill. */
async function readSkill() {
  const { fields, body } = parseFrontmatter(await readFile(SKILL_FILE, 'utf8'))
  if (fields.name !== SKILL_NAME) throw new Error(`${SKILL_FILE} name "${fields.name}" != "${SKILL_NAME}"`)
  if (!fields.description) throw new Error(`${SKILL_FILE} has no description`)
  return {
    name: SKILL_NAME,
    description: fields.description,
    invocation: {
      modelInvocable: fields['disable-model-invocation'] !== 'true',
      userInvocable: fields['user-invocable'] !== 'false',
    },
    resourceBase: { kind: 'directory', path: SKILL_DIR },
    content: body,
  }
}

/** Build the skill provider bound to the plugin logger. */
function createProvider(ctx) {
  return {
    name: PROVIDER,
    async list() {
      try {
        const skill = await readSkill()
        return [{
          name: skill.name,
          description: skill.description,
          invocation: skill.invocation,
          provider: PROVIDER,
          source: 'bundled',
          resourceBase: skill.resourceBase,
          rank: RANK,
          locator: SKILL_FILE,
        }]
      } catch (error) {
        ctx.logger.warn(`skill "${SKILL_NAME}" ignored: ${error.message}`)
        return []
      }
    },
    async get(candidate) {
      const skill = await readSkill()
      if (candidate.name !== skill.name) {
        throw new Error(`skill "${candidate.name}" is not packaged by ${PROVIDER}`)
      }
      return {
        name: skill.name,
        description: skill.description,
        invocation: skill.invocation,
        provider: PROVIDER,
        source: 'bundled',
        resourceBase: skill.resourceBase,
        content: skill.content,
      }
    },
  }
}

/** Cordis plugin name. */
export const name = 'poteto-agentic-playbook'
/** Service required by the packaged skill provider. */
export const inject = ['skills']

/** Register the packaged skill provider on `ctx.skills`. */
export function apply(ctx) {
  ctx.skills.registerProvider(() => createProvider(ctx))
}
