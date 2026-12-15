---
type: Tutorial
status: Published
level: Intermediate
topic:
  - Coding Agent
---
# Claude Code Best Practices Guide

> Your complete Claude Code operation manual - from beginner to expert

## 📌 Document Overview

**Document Positioning**: Complete Claude Code usage guide, covering the entire process from basic configuration to advanced workflows

**Target Audience**:
- AI Agent developers looking to improve coding efficiency
- Engineers interested in AI-assisted programming
- Teams hoping to master Claude Code

**Core Value**:
- ✅ Systematic learning path (from beginner to expert)
- ✅ Best practices validated in real-world scenarios
- ✅ Enterprise-level workflow patterns
- ✅ Complete command quick reference

**Reading Time**: Approximately 60-90 minutes (recommended to learn in segments)

---

## 📖 Table of Contents

- [Quick Start](#快速入门)
- [Core Configuration](#核心配置)
- [Basic Commands](#基础命令)
- [Workflow Patterns](#工作流模式)
- [Advanced Features](#高级功能)
- [Performance Optimization](#性能优化)
- [Automation and Integration](#自动化与集成)
- [Best Practices Summary](#最佳实践总结)
- [Command Quick Reference](#命令速查表)

---

## Quick Start

### Installation and Startup

```bash
# Install Claude Code
curl -sL https://install.anthropic.com | sh

# Or install using npm
npm install -g @anthropic-ai/claude-code

# Start interactive REPL
claude

# Start with an initial prompt
claude "Summarize this project"

# Check version
claude --version

# Update to the latest version
claude update
```

### Basic Operations

```bash
# Print mode - exits after execution
claude -p "Explain this function"

# Process pipeline content
cat logs.txt | claude -p "Analyze logs"

# Continue the most recent conversation
claude -c

# Restore a session by ID
claude -r "abc123" "Complete this PR"
```

---

## Core Configuration

### 1. CLAUDE.md - The Most Important File

`CLAUDE.md` is the "constitution" of your codebase, and Claude will automatically read this file as context.

#### Creation Location

- **Repository root directory**: `CLAUDE.md` (shared by the team, committed to git)
- **Local version**: `CLAUDE.local.md` (for personal use, added to .gitignore)
- **Home directory**: `~/.claude/CLAUDE.md` (global configuration)
- **Parent or subdirectory**: supports monorepo scenarios

#### Content Recommendations

```markdown
# Project Name

## Python Development Standards
- Always use Python 3.11+
- Test command: pytest tests/
- Use pyenv to manage Python versions

## Common Bash Commands
- npm run build: Build the project
- npm run typecheck: Run type checks

## Code Style
- Use ES module syntax (import/export), not CommonJS (require)
- Destructure imports whenever possible (e.g., import { foo } from 'bar')

## Internal Tools
### <Tool Name>
- Purpose: xxx
- Usage example: tool-cli --flag value
- Important: Never use --dangerous-flag, prefer --safe-flag

For complex usage or if you encounter FooBarError, refer to path/to/docs.md

## Workflow
- Always run type checks after completing code changes
- Prefer running individual tests over the entire test suite (for performance)
- Use rebase instead of merge to merge branches
```

#### Writing Techniques and Anti-Patterns

**✅ What to Do:**

1. **Start with guardrails, not a manual**: Write documentation based on where Claude makes mistakes, not a comprehensive manual from the beginning

2. **Provide alternatives**: Don't just say "Never use X", say "Don't use X, prefer Y"

3. **Guide to other documentation**: Don't @-reference entire files (it bloats the context), but indicate when to read them
   ```markdown
   For complex API usage or if you encounter AuthenticationError, refer to docs/api-guide.md
   ```

4. **Drive simplification of tools**: If CLI commands are complex and lengthy, don't write extensive documentation, but create a simple bash wrapper

5. **Use # shortcut**: Press the `#` key in Claude Code to have Claude automatically merge content into the relevant CLAUDE.md

**❌ What Not to Do:**

- ❌ Don't @-reference other documentation files in CLAUDE.md (it will embed them completely, wasting tokens)
- ❌ Don't just write negative constraints ("Never use..."), always provide alternatives
- ❌ Don't let the file become too lengthy, keep it concise (recommended 13-25KB)

#### Maintenance Strategy

- **Iterative Optimization**: Use [prompt improver](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/prompt-improver) to optimize instructions
- **Emphasize Key Points**: Highlight critical instructions with "IMPORTANT" or "YOU MUST"
- **Team Synchronization**: Maintain an `AGENTS.md` to ensure compatibility with other AI IDEs

### 2. settings.json Configuration

Location: `.claude/settings.json` or `~/.claude.json`

```json
{
  "permissions": {
    "allowedTools": [
      "Edit",
      "Bash(git:*)",
      "Bash(git commit:*)"
    ],
    "allowedDomains": [
      "docs.example.com"
    ]
  },
  "ANTHROPIC_API_KEY": "your-key-here",
  "HTTPS_PROXY": "http://localhost:8080",
  "MCP_TOOL_TIMEOUT": 60000,
  "BASH_MAX_TIMEOUT_MS": 300000
}
```

**Key Configuration Items:**

- **HTTPS_PROXY/HTTP_PROXY**: For debugging, to inspect raw traffic and prompts
- **MCP_TOOL_TIMEOUT/BASH_MAX_TIMEOUT_MS**: Increase timeout times for long-running commands
- **ANTHROPIC_API_KEY**: Use an enterprise API key, billed by usage rather than by seat
- **permissions**: Regularly audit the list of automatically allowed commands

### 3. Tool Permission Management

There are four ways to manage allowed tools:
```bash
# Method 1: Choose "Always allow" when prompted in the session

# Method 2: Use the /permissions command
/permissions
# Then add: Edit, Bash(git commit:*), mcp__puppeteer__puppeteer_navigate

# Method 3: Manually edit settings.json (recommended for team sharing)

# Method 4: Use CLI flags (session-level)
claude --allowedTools "Bash(git:*)" "Write" "Read"
```

**Recommended Whitelist:**

```bash
# Safe file operations
--allowedTools "Edit" "Write" "Read"

# Git operations
--allowedTools "Bash(git:*)" "Bash(git commit:*)"

# Prohibit dangerous operations
--disallowedTools "Bash(rm:*)" "Bash(sudo:*)" "Bash(chmod:*)"
```

### 4. Install gh CLI (for GitHub users)

```bash
# Install GitHub CLI
brew install gh  # macOS
# Or refer to: https://cli.github.com

# Authenticate
gh auth login
```

Claude will automatically use the `gh` CLI to interact with GitHub (create issues, open PRs, read comments, etc.).

---

## Basic Commands

### Session Management Commands

```bash
/help                     # Display help and available commands
/exit                     # Exit the REPL
/clear                    # Clear the conversation history (important! use frequently)
/config                   # Open the configuration panel
/doctor                   # Check the health of the Claude Code installation
/context                  # View the current context usage
/compact [description]    # Compress the conversation (not recommended, see performance optimization)
/cos                      # Display the cost and duration of the current session
/permissions              # Manage the tool permissions whitelist
/ide                      # Manage IDE integration
/mcp                      # Access MCP features
/init                     # Automatically generate the CLAUDE.md file
```

### Model Selection

```bash
# Switch models
claude --model sonnet                    # Use Sonnet (default)
claude --model opus                      # Use Opus
claude --model claude-sonnet-4-20250514  # Use a specific version
```

### Directory Management

```bash
# Add additional working directories
claude --add-dir ../apps ../lib

# Verify directory paths
claude --add-dir /path/to/project
```

### Output Format

```bash
# Different output formats
claude -p "query" --output-format json
claude -p "query" --output-format text
claude -p "query" --output-format stream-json

# Input format
claude -p --input-format stream-json

# Limit conversation turns
claude -p --max-turns 3 "query"

# Verbose logging
claude --verbose
```

### Keyboard Shortcuts

```
Ctrl+C          Cancel the current operation
Ctrl+D          Exit Claude Code
Tab             Auto-complete (file names, commands, etc.)
Up/Down         Browse command history
Escape          Interrupt Claude (retain context, can be redirected)
Escape x2       Jump back to history, edit previous prompts
Shift+Tab       Toggle auto-accept mode
```

---

## Workflow Modes

### 1. Exploration → Planning → Coding → Commit (Recommended)

This is the most general and effective workflow:

```bash
# Step 1: Explore the codebase
> Read all files that handle logs, do not write any code yet

# (Optional) Use sub-agents for in-depth investigation
> Use sub-agents to verify the error handling mechanism of the logging system

# Step 2: Develop a plan (using extended thinking)
> think hard: How to refactor the logging system to support structured logs? Develop a detailed plan

# Levels of thinking:
# "think" < "think hard" < "think harder" < "ultrathink"

# Step 3: (Optional) Document the plan
> Write your plan into PLAN.md so you can reset to this point later

# Step 4: Implementation
> Implement the solution according to the plan, validate the reasonableness as you implement each part

# Step 5: Commit
> Commit the results and create a pull request, update the README to explain your changes
```

**Key Points:**
- Steps 1-2 are crucial to prevent Claude from jumping directly to coding
- Use the "think" keyword to trigger extended thinking mode
- Consider using sub-agents to preserve the availability of the main context

### 2. Test-Driven Development (TDD) - Anthropic's Internal Favorite

```bash
# Step 1: Write tests
> We will perform test-driven development. Write tests based on expected input/output,
> do not create mock implementations even if the feature does not exist yet

# Step 2: Confirm test failures
> Run the tests and confirm they fail. Do not write any implementation code

# Step 3: Commit tests
> Commit these tests

# Step 4: Implement the feature
> Write code that passes the tests, do not modify the tests. Iterate until all tests pass

# Step 5: Verify overfitting
> Use an independent sub-agent to verify that the implementation is not overfitting to the tests

# Step 6: Commit code
> Commit the code and create a PR
```

**Advantages:**
- Claude has clear iteration goals (pass the tests)
- Continuous improvement until success
- Prevents over-engineering

### 3. Visual Iteration Workflow (UI Development)

```bash
# Step 1: Set up screenshot capability
> Use Puppeteer MCP or take screenshots manually

# Step 2: Provide design mockups
> Here is the design mockup (drag and drop images or paste screenshots)

# macOS screenshot shortcut:
# cmd+ctrl+shift+4 (screenshot to clipboard)
# Then ctrl+v to paste (not cmd+v)

# Step 3: Iterative implementation
> Implement the design with code, take a screenshot of the current result, compare with the design mockup, iterate until they match

# Step 4: Commit
> Commit the code once you are satisfied
```
**Tips:**
- After 2-3 iterations, the results are usually much better
- Clearly tell Claude that the result should be "visually appealing"

### 4. Codebase Q&A (Onboarding Tool)

```bash
# Direct questions, no special prompts needed
> How does the logging system work?
> How do I create a new API endpoint?
> What does the async move { ... } on line 134 of foo.rs do?
> What edge cases does CustomerOnboardingFlowImpl handle?
> Why do we call foo() on line 333 instead of bar()?
> What is the equivalent implementation in Java for line 334 of baz.py?
```

**Use Cases:**
- New hires quickly familiarize themselves with the codebase
- Understanding complex code logic
- Finding historical reasons for code changes

### 5. Git Workflow (90% of Git Interactions)

```bash
# Search git history
> What changes were included in version v1.2.3?
> Who is the owner of this specific feature? Please check the git history
> Why was this API designed this way? Check git blame and history

# Automatically write commit messages
> Review my changes and the recent history, and write a commit message

# Handle complex operations
> Restore the previous version of src/auth.py
> Resolve this rebase conflict
> Compare the differences between the feature-a and feature-b branches
```

### 6. GitHub Workflow

```bash
# Create a PR
> pr  # Claude understands "pr" as a shorthand

# Address code review comments
> Fix all comments on my PR and push

# Fix failed builds
> Review the CI failure logs, fix the issues, and push

# Categorize issues
> Go through all open GitHub issues and add appropriate labels
```

### 7. Secure YOLO Mode

```bash
# Skip all permission checks (dangerous!)
claude --dangerously-skip-permissions

# Applicable scenarios:
# - Fix lint errors
# - Generate boilerplate code
# - Rapid prototyping

# ⚠️ Security recommendations:
# Use in a Docker container without internet access
# Reference: https://github.com/anthropics/claude-code/.devcontainer
```

### 8. Checklist and Draft Board Workflow (Large Tasks)

```bash
# Handle a large number of lint errors
> Run the lint command and write all errors (including file names and line numbers) to LINT_TODO.md

> Address each issue in LINT_TODO.md, fix and verify, then check it off and move to the next one

# Applicable scenarios:
# - Code migration
# - Batch refactoring
# - Complex build scripts
```

### 9. Jupyter Notebook Workflow

```bash
# Data analysis
> Read analysis.ipynb and explain the output of the last chart

# Clean up the notebook
> Clean up this notebook to make it look good, prepare it for a presentation to colleagues
> Clearly: Optimize the viewing experience of data visualizations

# Recommended workflow:
# Open Claude Code and .ipynb files side by side in VS Code
```

---

## Advanced Features

### 1. Context Management (Compact vs Clear)

#### View Context Usage

```bash
/context  # View the usage of the 200k token context window
```

In large codebases (such as monorepos), the baseline cost for a new session is about 20k tokens (10%), leaving 180k tokens for modifications.

#### Three Context Management Strategies

**Strategy 1: /compact (Avoid Using)**

```bash
/compact "retain important parts"
```

❌ **Reasons Not Recommended:**
- Automatic compression is opaque, error-prone, and poorly optimized
- Key context may be lost

**Strategy 2: /clear + /catchup (Simple Restart)**

```bash
/clear  # Clear the state

# Create a custom command: .claude/commands/catchup.md
# Content: Read all changed files in my git branch

/catchup  # Read all changed files in the branch
```

✅ **Recommended For:** Simple tasks, quick restarts

**Strategy 3: Document & Clear (Complex Restart)**

```bash
# Step 1: Document progress
> Document your plan and current progress in detail in PROGRESS.md

# Step 2: Clear the context
/clear

# Step 3: Resume and continue
> Read PROGRESS.md and continue working
```

✅ **Recommended For:** Large tasks, long-term work

### 2. Custom Slash Commands

Location: `.claude/commands/` or `~/.claude/commands`

**Example 1: catchup Command**

`.claude/commands/catchup.md`:
```markdown
Read all changed files in my current git branch and summarize the changes.
```

Usage: `/catchup`

**Example 2: Fix GitHub Issue**

`.claude/commands/fix-github-issue.md`:
```markdown
Please analyze and fix the GitHub issue: $ARGUMENTS.

Follow these steps:
1. Use `gh issue view` to get the issue details
2. Understand the problem described in the issue
3. Search the codebase for relevant files
4. Implement the necessary changes to fix the issue
5. Write and run tests to verify the fix
6. Ensure the code passes linting and type checking
7. Create a descriptive commit message
8. Push and create a PR

Remember to use the GitHub CLI (`gh`) for all GitHub-related tasks.
```

Usage: `/project:fix-github-issue 1234`

**Example 3: PR Command**

`.claude/commands/pr.md`:
```markdown
Clean up my code, stage it, and prepare a pull request with a descriptive title and description.
```
Use: `/pr`

**⚠️ Note:**
- Do not create overly complex custom commands (anti-pattern)
- Slash commands should be simple personal shortcuts, not a new "magic command" system

### 3. Subagents

#### Built-in Method: Task(...) (Recommended)

```bash
# Let the main Agent decide when to delegate
> Analyze this project structure, and use Task(...) to delegate subtasks to your clone if necessary

# Claude will automatically use Task(...) or Explore(...) to create clones
```

✅ **Advantages:**
- The main Agent retains all context (CLAUDE.md)
- Dynamic delegation, decided by the Agent itself on how to divide tasks
- "Master-Clone" architecture, highly flexible

#### Custom Subagents (Not Recommended)

```bash
# Create dedicated subagents
# For example: .claude/subagents/python-tests.md
```

❌ **Issues:**
1. **Isolated Context**: The main Agent loses test-related context and cannot reason holistically
2. **Enforced Workflow**: Imposes a human-defined workflow on the Agent
3. **Reduced Flexibility**: The Agent cannot adjust its strategy based on actual circumstances

**Conclusion:** Use Task(...) to let the main Agent manage delegation, rather than predefining dedicated subagents.

### 4. MCP (Model Context Protocol)

#### Correct Usage of MCP

**Do Not Do:** ❌ Create bloated API mirrors
```bash
# Poor MCP design:
read_thing_a(), read_thing_b(), read_thing_c(),
update_thing_a(), update_thing_b(), ...
# (Dozens of tools, just mirroring REST API)
```

**Should Do:** ✅ Provide high-level data gateways
```bash
# Good MCP design:
download_raw_data(filters...)
take_sensitive_gated_action(args...)
execute_code_in_environment_with_state(code...)
```

#### Configuring MCP

```bash
# Configure MCP server
claude --mcp

# Or via /mcp command
/mcp

# Debug MCP
claude --mcp-debug
```

#### Three Configuration Methods

1. **Project Configuration**: Available in the project directory
2. **Global Configuration**: Available in all projects
3. **Checked-in .mcp.json**: Available to all team members

**Example .mcp.json**:
```json
{
  "mcpServers": {
    "puppeteer": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-puppeteer"]
    },
    "sentry": {
      "command": "npx",
      "args": ["-y", "@your-org/sentry-mcp"]
    }
  }
}
```

#### Recommended Use Cases for MCP

✅ **Suitable for MCP:**
- Complex, stateful environments (e.g., Playwright, iOS Simulator)
- Operations requiring authentication and security boundaries
- Cross-network data access

❌ **Not Suitable for MCP:**
- Stateless tools (use simple CLI instead)
- Pure data queries (provide a raw data download API and let the Agent handle it with scripts)

### 5. Skills - More Important than MCP

#### What are Skills

Skills are the formalized productization of the "Scripting Agent" model:

**Three Stages of Agent Autonomy:**

1. **Single Prompt**: Provide all context in one prompt (not scalable)
2. **Tool Calling**: Handcraft tools to abstract reality (classic Agent model, but creating new abstraction bottlenecks)
3. **Scripting**: Give the Agent access to the raw environment (binaries, scripts, documents), allowing it to dynamically write code for interaction (most flexible)

**Skills = Formalized Scripting**

#### Skills vs MCP

- **MCP**: Security gateway, managing authentication, network, and security boundaries
- **Skills**: Discoverable, documented CLI/scripts, dynamically callable by the Agent

#### How to Use Skills

```bash
# Skills are essentially documented CLI tools
# Record them in CLAUDE.md or a dedicated SKILL.md

# Example SKILL.md:
# Tool: internal-deploy-cli
# Usage: internal-deploy-cli --env prod --service api
# Description: Deploy services to production
# Examples: ...
```

**Tips:**
- If you are already using CLI instead of MCP, you are already using the concept of Skills
- SKILL.md just makes these CLIs more organized, shareable, and discoverable

### 6. Hooks - Key Enterprise Functionality

#### What are Hooks

Hooks are deterministic "must-do" rules that complement the "should-do" recommendations in CLAUDE.md.

#### Two Hook Strategies

**Strategy 1: Block-at-Submit Hooks (Recommended)**

```javascript
// .claude/hooks/pre-commit.js
// PreToolUse hook wraps Bash(git commit)

if (!fs.existsSync('/tmp/agent-pre-commit-pass')) {
  throw new Error('Tests must pass before commit. Run tests first.');
}
```

Workflow:
1. Claude writes code
2. Attempts to commit
3. Hook checks the `/tmp/agent-pre-commit-pass` file
4. If tests fail, block the commit, and Claude enters a "test-fix" loop
5. After tests pass, allow the commit

✅ **Advantages:**
- Verify at the final result
- Allow the Agent to complete the full plan
- Do not "frustrate" the Agent mid-process

**Strategy 2: Hint Hooks (Suggestive)**

```javascript
// Simple, non-blocking hints
if (isSuboptimal(code)) {
  console.log('Hint: Consider using pattern X instead of Y');
}
```

✅ **Suitable For:** Providing optimization suggestions, but not enforcing them
**❌ Avoid: Block-at-Write Hooks**

Do not block during `Edit` or `Write`:
- Mid-process blocking can confuse or "frustrate" the Agent
- It disrupts the Agent's overall plan

### 7. Planning Mode

```bash
# Start planning mode
> Please create a detailed plan to implement a user authentication system,
> including checkpoints, and pause at each checkpoint to show your work

# Use extended thinking
> think harder: Create a plan to refactor the entire database layer
```

**Best Practices:**
- Use planning mode for any "large" feature changes
- Define "checkpoints" to allow Claude to pause at critical points
- Use planning to build intuition about the minimum required context

**Enterprise-Level: Custom Planning Tools**

Build on the Claude Code SDK to enforce internal best practices:
- Technical design format
- Code structure standards
- Data privacy and security requirements

### 8. Session History and Recovery

```bash
# Resume a session
claude --resume abc123 "Continue the previous work"

# Continue the most recent session
claude --continue

# Learn from history
> Summarize how you resolved the AuthenticationError last time
```

**Advanced Usage: Mining Historical Data**

```bash
# Session history location
~/.claude/projects/

# Meta-analysis script (write your own)
# - Find common exceptions
# - Analyze permission request patterns
# - Identify error patterns
# - Improve CLAUDE.md and tools
```

---

## Performance Optimization

### 1. Context Management Techniques

```bash
# Frequently use /clear
/clear  # Clear context between tasks

# Limit conversation turns
claude -p --max-turns 5 "focused query"

# Use /compact (cautiously)
/compact "retain important parts"  # Use only when necessary

# View context usage
/context  # Monitor token usage
```

### 2. Specific Prompts

**❌ Poor Prompt:**
```
Fix this bug
```

**✅ Good Prompt:**
```
Fix the authentication bug in src/auth.py. The issue is that the session token is not being set correctly after the user logs in. Please:
1. Check the login() function
2. Ensure set_session_token() is called
3. Add unit tests to verify the fix
4. Run the test suite to ensure no other functionality is broken
```

**Key Principles:**
- Claude can infer intent, but it cannot read minds
- Specificity = Better first-time success rate = Fewer iterations = Faster results

### 3. Providing Visual and Data Inputs

#### Visual Inputs

```bash
# Method 1: Paste screenshots
# macOS: cmd+ctrl+shift+4 to screenshot to clipboard
#        then ctrl+v to paste (not cmd+v!)

# Method 2: Drag and drop images
# Drag and drop directly into the prompt input box

# Method 3: File path
> View designs/mockup.png and implement this UI
```

#### Data Inputs

```bash
# Method 1: Direct paste (most common)
> Analyze this data:
> [Paste CSV or JSON]

# Method 2: Pipeline input
cat logs.txt | claude -p "Analyze error patterns"

# Method 3: Have Claude fetch
> Use the gh CLI to fetch the last 10 issues and categorize them

# Method 4: Read files or URLs
> Read data/metrics.csv and create a visualization
> Fetch https://docs.example.com/api and summarize
```

### 4. Referencing Files and URLs

```bash
# Use Tab completion to quickly reference files
> Update the authentication logic in src/[Tab]
> Read the API specifications in docs/[Tab]

# Provide URLs
> Fetch and read https://example.com/docs/api-guide
> Refer to this design: https://figma.com/file/abc123

# Manage domain whitelists
/permissions
# Add docs.example.com to the whitelist
```

### 5. Course Correction Techniques

#### Four Correction Tools

**Tool 1: Advance Planning**
```bash
> Create a detailed plan to implement X. Do not write any code until I confirm the plan is feasible
```

**Tool 2: Interrupt (Escape)**
```
Press Escape: Interrupt the current operation (thinking, tool calls, file edits)
Retain context, can redirect or expand instructions
```

**Tool 3: Revert History (Escape x2)**
```
Double press Escape: Jump back to the history
Edit previous prompts, explore different directions
Can repeatedly edit and retry
```

**Tool 4: Undo Changes**
```bash
> Undo your recent changes to auth.py
> Revert to the previous version, let's try a different approach
```

**Principles:**
- Claude occasionally succeeds on the first try, but corrections usually lead to better and faster results
- Be an active collaborator, not a passive observer

### 6. Auto-Accept Mode

```bash
# Switch to auto-accept mode
Shift+Tab

# Applicable scenarios:
# - Simple tasks
# - Highly trusted operations
# - Rapid prototyping

# Note:
# - Usually, better results are achieved through active collaboration
# - Do not completely "let go"
```

---

## Automation and Integration

### 1. Headless Mode

For CI, pre-commit hooks, build scripts, and automation.

```bash
# Basic headless mode
claude -p "Analyze the codebase" --output-format json > analysis.json

# Streaming JSON
claude -p "Large task" --output-format stream-json

# Batch processing
claude -p --max-turns 1 "Quick query"
```

### 2. Automated Issue Triage

```bash
# GitHub Actions example
# .github/workflows/issue-triage.yml

name: Issue Triage
on:
  issues:
    types: [opened]

jobs:
  triage:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - run: |
          claude -p "Analyze issue #${{ github.event.issue.number }} and add appropriate labels" \
            --output-format json \
            --allowedTools "Bash(gh:*)"
```
### 3. Subjective Code Review

```bash
# Run Claude in CI
# .github/workflows/code-review.yml

- name: Claude Code Review
  run: |
    git diff HEAD~1 | claude -p "
    Review this PR, check for:
    - Spelling errors
    - Outdated comments
    - Misleading function/variable names
    - Unhandled edge cases
    Output the review comments in JSON format
    " --output-format json > review.json
```

### 4. Multiple Claude Parallel Workflows

#### Mode 1: One Writes Code, One Reviews

```bash
# Terminal 1
> Implement user authentication system

# After completion, Terminal 2
> Review Claude's work in Terminal 1, check for security and best practices

# Terminal 3 (or Terminal 1 /clear)
> Read the code and review feedback, modify the code based on feedback
```

#### Mode 2: Multiple Git Checkouts

```bash
# Create 3-4 git checkouts
mkdir ../project-copy-{1,2,3,4}
git clone . ../project-copy-1
git clone . ../project-copy-2
# ...

# Start in different terminals
cd ../project-copy-1 && claude "Implement feature A"
cd ../project-copy-2 && claude "Implement feature B"
cd ../project-copy-3 && claude "Fix bug C"
cd ../project-copy-4 && claude "Refactor module D"

# Check progress cyclically, approve permission requests
```

#### Mode 3: Git Worktrees (Recommended)

```bash
# Create worktrees
git worktree add ../project-feature-a feature-a
git worktree add ../project-feature-b feature-b
git worktree add ../project-refactor-c refactor-c

# Start Claude in each worktree
cd ../project-feature-a && claude
cd ../project-feature-b && claude
cd ../project-refactor-c && claude

# Tips:
# - Use consistent naming conventions
# - Keep one terminal tab for each worktree
# - Mac iTerm2 users: set up notification reminders

# Cleanup
git worktree remove ../project-feature-a
```

**Advantages:**
- Share Git history, save space
- Independent working directories
- Suitable for parallel independent tasks

### 5. Two Modes of Headless Mode

#### Mode A: Fan-out - Large-scale Processing

```bash
#!/bin/bash
# Large-scale migration or analysis

# Step 1: Generate task list
claude -p "Generate a list of files that need to be migrated from React to Vue" \
  --output-format json > tasks.json

# Step 2: Loop through and process
cat tasks.json | jq -r '.files[]' | while read file; do
  claude -p "Migrate $file from React to Vue.\
    Return OK if completed, FAIL if failed" \
    --allowedTools Edit Bash(git commit:*) \
    --max-turns 5
done
```

**Applicable Scenarios:**
- Code migration (thousands of files)
- Log analysis (hundreds of log files)
- Batch data processing

#### Mode B: Pipeline - Integration into Data Flow

```bash
# Integrate into existing pipeline
cat data.csv | \
  process_step_1 | \
  claude -p "Clean and standardize data" --output-format json | \
  process_step_2 | \
  save_results

# Debugging
claude -p "Task" --verbose  # Use for debugging
claude -p "Task"            # Turn off verbose in production
```

### 6. Claude Code GitHub Action (GHA)

This is the most powerful way to operationalize Claude Code.

```yaml
# .github/workflows/claude-pr.yml
name: Claude PR from Slack

on:
  repository_dispatch:
    types: [slack-request]

jobs:
  claude-fix:
    runs-on: ubuntu-latest
    container:
      image: anthropic/claude-code:latest
    
    steps:
      - uses: actions/checkout@v2
      
      - name: Run Claude
        run: |
          claude -p "${{ github.event.client_payload.request }}" \
            --allowedTools Edit Bash(git:*) \
            --dangerously-skip-permissions
      
      - name: Create PR
        run: |
          git push origin HEAD:auto-fix-${{ github.run_id }}
          gh pr create --title "Auto-fix from Claude" --body "..."
```

**Use Cases:**
- Trigger PRs from Slack
- Automatically fix bugs from Jira
- Automatically fix issues from CloudWatch alerts

**Data-driven Improvement Loop:**

```bash
# Query GHA logs to find common errors
query-claude-gha-logs --since 5d | \
  claude -p "Identify where other Claude instances are getting stuck, fix it, and then submit a PR"

# Improvement process:
# Bug -> Improve CLAUDE.md / CLI -> Better Agent
```

**Advantages:**
- Fully customizable container and environment
- Powerful sandboxing and audit controls
- Supports all advanced features (Hooks, MCP)
- More controllable than Cursor background Agent or Codex Web UI
### 7. Claude Code SDK

Claude Code is not only a CLI but also a powerful SDK.

#### Three Usage Methods

**Usage 1: Large-scale Parallel Scripting**

```bash
#!/bin/bash
# Parallel large-scale refactoring

ls src/**/*.js | xargs -P 10 -I {} claude -p \
  "Change all references to foo to bar in {}" \
  --max-turns 1 \
  --output-format json
```

**Usage 2: Internal Chat Tool**

```python
# Build a simple chat interface for non-technical users
# For example: automatically invoke the Claude Code SDK to fix installation failures

from claude_code import Agent

agent = Agent()
try:
    install_package()
except InstallError as e:
    # Let Claude fix the issue
    agent.run(f"Fix installation error: {e}")
    install_package()  # Retry
```

**Usage 3: Rapid Agent Prototyping**

```python
# Quickly prototype new Agent ideas
from claude_code import Agent, Tool

# For example: a threat investigation Agent
investigator = Agent(
    tools=[custom_cli_tool, mcp_server],
    system_prompt="You are an expert in security threat investigation..."
)

investigator.run("Investigate this suspicious login event")
```

**Recommendations:**
- Use as the default Agent framework (replacing LangChain/CrewAI)
- Suitable for both coding and non-coding tasks
- Quickly test ideas before deciding to build a complete system

---

## Best Practices Summary

### Core Principles

#### 1. CLAUDE.md is Key

- ✅ Start with guardrails, iterate based on Claude's errors
- ✅ Provide alternatives, not just "don't"
- ✅ Guide reading other documents, avoid @-mentioning entire files
- ✅ Keep it concise, drive simplification
- ❌ Do not try to write a complete manual

#### 2. Context Management is Crucial

- ✅ Frequently use `/clear` to clear context between tasks
- ✅ Use `/context` to monitor token usage
- ✅ Use the "Document & Clear" pattern for large tasks
- ❌ Avoid relying on `/compact` (unreliable)

#### 3. Specify Your Instructions

- ✅ Provide detailed, multi-step instructions
- ✅ Use "think" / "think hard" / "think harder" to trigger extended thinking
- ✅ Explicitly tell Claude when not to code (exploration phase)
- ❌ Do not expect Claude to read your mind

#### 4. Show Claude the Results

- ✅ Provide screenshots, design drafts, data visualizations
- ✅ Use tests as iteration targets
- ✅ Have Claude take and compare screenshots with designs
- ✅ Explicitly request visually appealing results

#### 5. Collaborate Actively, Correct Proactively

- ✅ Request a plan before coding
- ✅ Use Escape to interrupt and redirect
- ✅ Use Escape x2 to edit historical prompts
- ✅ Have Claude undo and retry
- ❌ Do not completely "let go," stay involved

#### 6. Use the Right Architecture

- ✅ Use Task(...) to dynamically delegate to the main Agent
- ✅ MCP should be a simple data gateway, not an API mirror
- ✅ Prefer CLI + Skills over complex MCP
- ❌ Avoid custom sub-agents (they isolate context)

#### 7. Testing and Validation

- ✅ Use TDD workflow (write tests -> implement)
- ✅ Use Hooks to validate on commit (not on write)
- ✅ Have an independent Claude review the code
- ✅ Use sub-agents to validate for overfitting

#### 8. Extension and Automation

- ✅ Use git worktrees for parallel multi-tasking
- ✅ Use headless mode for batch processing
- ✅ Operationalize Claude Code with GHA
- ✅ Use the SDK to quickly prototype new Agents

### Security Recommendations

- ⚠️ Avoid `--dangerously-skip-permissions` (unless in a container)
- ⚠️ Use `--disallowedTools` to prohibit dangerous commands
- ⚠️ Regularly review the tool permissions whitelist
- ⚠️ Keep Claude Code updated
- ⚠️ Use Hooks to enforce validation in production environments

### Workflow Recommendations

- 📌 Use planning mode for any "large" features
- 📌 Create simple shortcut commands in .claude/commands/
- 📌 Use JSON output for automation
- 📌 Use session IDs to manage long-running tasks
- 📌 Regularly `/clear` to keep context focused

### Team Collaboration

- 👥 Commit CLAUDE.md to git (team-shared)
- 👥 Check in .claude/settings.json to source control
- 👥 Share MCP configurations using .mcp.json
- 👥 Document custom slash commands for team use
- 👥 Use GHA logs to drive improvement loops

### Performance Recommendations

- ⚡ Use `--max-turns` to limit context
- ⚡ Increase MCP_TOOL_TIMEOUT and BASH_MAX_TIMEOUT_MS
- ⚡ Use Tab completion to quickly reference files
- ⚡ Pipe large data inputs, do not paste
- ⚡ Use streaming JSON to handle large outputs

---

## Command Quick Reference

### CLI Commands

| Command | Description | Example |
|-----|-----|-----|
| `claude` | Start interactive REPL | `claude` |
| `claude "query"` | Start with a prompt | `claude "Explain this project"` |
| `claude -p "query"` | Print mode, exit after execution | `claude -p "Explain the function"` |
| `claude -c` | Continue the most recent conversation | `claude -c` |
| `claude -r "id" "query"` | Restore session by ID | `claude -r "abc123" "Complete PR"` |
| `claude update` | Update to the latest version | `claude update` |
| `claude --mcp` | Configure MCP server | `claude --mcp` |

### CLI Flags

| Flag | Description | Example |
|-----|-----|-----|
| `--model` | Specify the model | `--model sonnet` |
| `--add-dir` | Add working directories | `--add-dir ../apps ../lib` |
| `--allowedTools` | Allow tools without prompts | `--allowedTools "Bash(git:*)"` |
| `--disallowedTools` | Prohibit specific tools | `--disallowedTools "Bash(rm:*)"` |
| `--output-format` | Set output format | `--output-format json` |
| `--input-format` | Set input format | `--input-format stream-json` |
| `--max-turns` | Limit conversation turns | `--max-turns 3` |
| `--verbose` | Enable detailed logs | `--verbose` |
| `--continue` | Continue session | `--continue` |
| `--resume` | Restore session | `--resume abc123` |
| `--dangerously-skip-permissions` | Skip all permission prompts (dangerous!) | `--dangerously-skip-permissions` |
| `--mcp-debug` | Debug MCP configuration | `--mcp-debug` |
### Slash Commands

| Command | Description |
|---------|-------------|
| `/help` | Display help and available commands |
| `/exit` | Exit the REPL |
| `/clear` | Clear the conversation history |
| `/config` | Open the configuration panel |
| `/doctor` | Check installation health |
| `/cos` | Display cost and duration |
| `/context` | View context usage |
| `/ide` | Manage IDE integration |
| `/compact [description]` | Compress the conversation (use with caution) |
| `/mcp` | Access MCP features |
| `/permissions` | Manage tool permissions |
| `/init` | Generate CLAUDE.md file |

### Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+C` | Cancel the current operation |
| `Ctrl+D` | Exit Claude Code |
| `Tab` | Auto-complete (files, commands) |
| `Up/Down` | Browse command history |
| `Escape` | Interrupt Claude (retain context) |
| `Escape x2` | Jump back to history, edit prompt |
| `Shift+Tab` | Toggle auto-accept mode |

### Common Tool Whitelist

```bash
# Safe file operations
--allowedTools "Edit" "Write" "Read"

# Git operations
--allowedTools "Bash(git:*)" "Bash(git commit:*)"

# Prohibit dangerous operations
--disallowedTools "Bash(rm:*)" "Bash(sudo:*)" "Bash(chmod:*)"
```

### Common Workflow Commands

```bash
# Explore -> Plan -> Code -> Commit
> Read relevant files, do not code yet
> think hard: Develop an implementation plan
> Implement code based on the plan
> Commit and create a PR

# TDD Workflow
> Write tests (do not create mock implementations)
> Run tests to confirm failure
> Commit tests
> Write code to pass the tests
> Commit code

# Visual Iteration
> This is the design (paste screenshot)
> Implement the design, screenshot the result, iterate until it matches
> Commit code

# Codebase Q&A
> How does the logging system work?
> Check git history and explain the design rationale

# Git Workflow
> Write a commit message
> Resolve this rebase conflict
> What changes are included in version v1.2.3?

# GitHub Workflow
> pr
> Fix comments on my PR and push
> View and fix CI failure logs
```

### File and Directory Structure

```
project/
├── CLAUDE.md              # Project-level configuration (commit to git)
├── CLAUDE.local.md        # Personal configuration (do not commit)
├── .mcp.json              # MCP configuration (commit to git)
├── .claude/
│   ├── settings.json      # Project-level settings (recommended to commit)
│   ├── commands/          # Custom slash commands
│   │   ├── catchup.md
│   │   ├── pr.md
│   │   └── fix-github-issue.md
│   └── hooks/             # Hooks (enterprise-level)
│       └── pre-commit.js
├── ~/.claude/
│   ├── CLAUDE.md          # Global configuration
│   ├── settings.json      # Global settings
│   └── commands/          # Global commands
└── ~/.claude.json         # Global configuration (alternative)
```

---

## Resource Links

### Official Documentation

- [Claude Code Official Documentation](https://docs.anthropic.com/en/docs/claude-code)
- [Claude Code GitHub Repository](https://github.com/anthropics/claude-code)
- [Anthropic API Documentation](https://docs.anthropic.com/)
- [MCP Documentation](https://modelcontextprotocol.io/docs/getting-started/intro)

### Useful Tools

- [Prompt Improver](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/prompt-improver) - Optimize prompts
- [GitHub CLI](https://cli.github.com) - gh command-line tool
- [Puppeteer MCP Server](https://github.com/modelcontextprotocol/servers/tree/main/src/puppeteer) - Browser automation
- [Docker Dev Container](https://github.com/anthropics/claude-code/tree/main/.devcontainer) - Secure container environment

### Advanced Reading

- [AI Can't Read Your Docs](https://blog.sshh.io/p/ai-cant-read-your-docs) - Writing AI-friendly documentation
- [Building Multi-Agent Systems](https://blog.sshh.io/p/building-multi-agent-systems-part) - Master-Clone architecture
- [Everything Wrong with MCP](https://blog.sshh.io/p/everything-wrong-with-mcp) - Correct usage of MCP

---

## Conclusion

Claude Code represents a significant shift in AI-assisted programming towards the "agent-based programming" (Agentic Coding) paradigm. Unlike traditional code completion tools, Claude Code provides engineers with a true AI programming partner by offering near-native model access, flexible tool integration, and a multi-instance collaboration mode.

**Key Mindset Shifts:**

- From "humans write code, AI assists" → "humans define intent, AI implements details"
- From "learning fixed commands" → "natural language conversational collaboration"
- From "single tool" → "programmable Agent framework"

**Keys to Success:**

1. **Invest in CLAUDE.md**: This is your most important configuration file
2. **Iterate and Learn**: Optimize workflows based on actual errors
3. **Active Collaboration**: Do not "let go," actively guide
4. **Correct Architecture**: Task(...) > Custom sub-agents, CLI + Skills > Complex MCP
As more engineers adopt this working model, we are witnessing a fundamental shift in software development paradigms. This guide is not only a tool manual but also a methodology for engineering in this new era.

**Get started now:**

```bash
# Install Claude Code
curl -sL https://install.anthropic.com | sh

# Initialize in your project
cd your-project
claude /init

# Start conversational programming
claude "Help me understand the architecture of this project"
```

Wish you success on your journey with AI-assisted programming!

---

**Last Updated**: November 2025

**Version**: v1.0

**Maintainer**: Based on the Claude Code Cheat Sheet and Anthropic's official best practices

---

## Appendix: Frequently Asked Questions

### Q: How long should CLAUDE.md be?

**A:**
- Personal projects: Casual, typically 5-10KB
- Team projects: Recommended 13-25KB
- Enterprise monorepos: Can be 25KB+, but must be carefully managed

Principle: Keep it concise, document only the tools and norms used by 30%+ of engineers.

### Q: When to use /compact vs /clear?

**A:**
- **Use /clear first**: For simple tasks, switching between tasks
- **Avoid /compact**: Unreliable, can lose context
- **Document & Clear**: For large tasks, where progress needs to be persisted

### Q: Custom sub-agents vs Task(...), which is better?

**A:**
- **Task(...) is better**: Allows the main Agent to dynamically decide delegation, retains full context
- **Problems with custom sub-agents**: Isolates context, enforces workflows, reduces flexibility

Use Task(...) unless there is a very specific requirement.

### Q: How to choose between MCP and CLI?

**A:**
- **Use CLI**: For stateless operations, simple tools, data queries
- **Use MCP**: For stateful environments (Playwright), when security boundaries are needed, for cross-network access

If it can be written as a simple CLI, don't use MCP.

### Q: How to handle performance issues with large codebases?

**A:**
1. Frequently use `/clear` to keep the context focused
2. Use `--max-turns` to limit the number of turns
3. Streamline CLAUDE.md, include only core information
4. Use `--add-dir` to limit the working directory
5. Regularly check `/context` to monitor usage

### Q: Is --dangerously-skip-permissions safe?

**A:**
- **Not safe**: Can lead to data loss, system damage, and data leaks
- **Safe usage**: Only in Docker containers with no internet access
- **Recommended scenarios**: Fixing lint, generating boilerplate code, rapid prototyping

Avoid using in production environments.

### Q: How to get your team to adopt Claude Code?

**A:**
1. Create a team-shared CLAUDE.md
2. Commit .claude/settings.json to git
3. Create commonly used custom slash commands
4. Share success stories and best practices
5. Use GHA to demonstrate automation capabilities

Start from the onboarding process, have new hires use Claude Code to learn the codebase.

### Q: How to debug Claude's erroneous behavior?

**A:**
1. Use `--verbose` to view detailed logs
2. Use `HTTPS_PROXY` to inspect the original prompts
3. Check CLAUDE.md for conflicting instructions
4. Review session history: `~/.claude/projects/`
5. Iteratively optimize prompts and CLAUDE.md

### Q: Can Claude Code be used in CI/CD?

**A:**
Yes! Recommended methods:
1. **GitHub Actions**: Use the official claude-code-action
2. **Containerization**: Run in Docker to control the environment
3. **Headless mode**: `claude -p` + `--output-format json`
4. **Audit**: Save logs, review and improve regularly

This is the most powerful way to operationalize Claude Code.