# PhantAuth CLI — Agent Instructions

This is the **PhantAuth CLI** — a command-line tool for generating random users, teams, and domains using the PhantAuth API.

## What This CLI Does

PhantAuth is a random user generator with OpenID Connect support. Use it to:
- Generate realistic fake users for testing
- Create teams with members
- Generate random domains
- Support multi-tenant configurations

## Installation

```bash
npm install -g @ktmcp-cli/phantauth
```

## Key Commands

```bash
# Generate random user
phantauth user generate

# Generate user with specific login
phantauth user generate johndoe

# Get user by login
phantauth user get alice

# Generate random team
phantauth team generate

# Get team members
phantauth team members acme

# Generate domain
phantauth domain

# All commands support --json
phantauth user generate --json
```

## Configuration

```bash
# Set custom tenant
phantauth config set --tenant mytenant

# Set custom base URL
phantauth config set --base-url https://phantauth.net

# Show current config
phantauth config show
```

## When to Use This CLI

Use this CLI when you need to:
- Generate test users for development or testing
- Populate demo applications with realistic user data
- Create teams for testing team-based features
- Generate random data for prototyping

## No API Key Required

PhantAuth is free and open — no API key needed.

## JSON Output

All commands support `--json` flag for machine-readable output that can be piped to `jq` or other tools.
