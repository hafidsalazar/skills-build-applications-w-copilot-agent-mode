---
name: create-skill
description: "Use when: you need to turn a repeated workflow, review checklist, or debugging process into a reusable skill for this workspace."
---

# Create a Reusable Skill

## Purpose

Turn a repeatable multi-step workflow into a durable skill so it can be invoked again later with minimal re-explanation.

## When to use this skill

Use this skill when the conversation reveals a workflow that:
- is repeated or likely to recur
- has clear steps and decision points
- benefits from a reusable checklist or procedure
- should be preserved for future use in this workspace

## Workflow

1. Identify the workflow
   - Extract the step-by-step process being followed.
   - Note decision points, branching logic, and important tradeoffs.
   - Capture any quality criteria or completion checks.

2. Decide the right customization primitive
   - Use a skill when the task is multi-step and reusable.
   - Use a prompt when the task is a single focused action with parameters.
   - Use a custom agent when the workflow needs context isolation or different tool restrictions.
   - Use instructions when the guidance should apply broadly across many tasks.

3. Choose the scope
   - Use a workspace-scoped skill for project-specific workflows in this repository.
   - Use a user-level customization for personal habits that should carry across workspaces.

4. Draft the skill file
   - Create a folder named after the skill, such as .github/skills/<skill-name>/.
   - Add a SKILL.md file with YAML frontmatter.
   - Include:
     - a clear name
     - a strong description that contains trigger phrases such as "Use when: ..."
     - a concise purpose section
     - the workflow steps
     - decision points and branching logic
     - validation or completion criteria

5. Validate the result
   - Confirm the file is in the correct location.
   - Verify the YAML frontmatter is valid.
   - Ensure the description is specific enough for discovery.
   - Make sure the skill is actionable and not overly generic.

## Quality bar

A strong skill should:
- be specific enough to be useful without extra explanation
- capture the real workflow rather than a generic summary
- include concrete steps and completion checks
- avoid vague language and unhelpful boilerplate

## Example prompts

- "Turn this debugging workflow into a reusable skill."
- "Package this review checklist as a workspace skill."
- "Create a skill for our standard implementation workflow."

## Related customizations to consider next

- a prompt for a narrower single-task action
- file instructions for recurring conventions in specific folders
- a custom agent for a multi-stage workflow with isolated context
