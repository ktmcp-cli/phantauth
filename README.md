![Banner](https://raw.githubusercontent.com/ktmcp-cli/phantauth/main/banner.svg)

> "Six months ago, everyone was talking about MCPs. And I was like, screw MCPs. Every MCP would be better as a CLI."
>
> — [Peter Steinberger](https://twitter.com/steipete), Founder of OpenClaw
> [Watch on YouTube (~2:39:00)](https://www.youtube.com/@lexfridman) | [Lex Fridman Podcast #491](https://lexfridman.com/peter-steinberger/)

# PhantAuth CLI

> **⚠️ Unofficial CLI** - Not officially sponsored or affiliated with PhantAuth.

A production-ready command-line interface for [PhantAuth](https://phantauth.net/) — Random user generator with OpenID Connect support. Perfect for testing, development, and demos. Like Lorem Ipsum, but for user accounts.

## Features

- **Random Users** — Generate realistic fake users with complete profiles
- **Teams** — Generate random teams with members
- **Domains** — Generate random domain names
- **Tenants** — Multi-tenant support for customization
- **OpenID Connect** — Built-in OIDC provider support
- **JSON output** — All commands support `--json` for scripting
- **No API key required** — Free and open to use

## Installation

```bash
npm install -g @ktmcp-cli/phantauth
```

## Quick Start

```bash
# Generate a random user
phantauth user generate

# Generate a user with specific login
phantauth user generate johndoe

# Get user details
phantauth user get johndoe

# Generate a team
phantauth team generate

# Get team members
phantauth team members acme
```

## Commands

### Config

```bash
phantauth config set --tenant mytenant
phantauth config set --base-url https://phantauth.net
phantauth config show
```

### User

```bash
phantauth user generate              # Random user
phantauth user generate alice        # User with login "alice"
phantauth user get bob               # Get specific user
phantauth user generate --json       # JSON output
```

### Team

```bash
phantauth team generate              # Random team
phantauth team generate acme         # Team named "acme"
phantauth team get acme              # Get specific team
phantauth team members acme          # Get team members
```

### Domain

```bash
phantauth domain                     # Random domain
phantauth domain example             # Domain named "example"
```

### Tenant

```bash
phantauth tenant                     # Get default tenant info
phantauth tenant custom              # Get custom tenant info
```

## JSON Output

All commands support `--json` for structured output:

```bash
phantauth user generate --json | jq '.email'
phantauth team members acme --json | jq '.[].name'
```

## Use Cases

- **Testing** — Generate test users for development
- **Demos** — Populate demo apps with realistic data
- **CI/CD** — Automated testing with random users
- **Prototyping** — Quick user data for mockups

## Why CLI > MCP?

No server to run. No protocol overhead. Just install and go.

- **Simpler** — Just a binary you call directly
- **Composable** — Pipe to `jq`, `grep`, `awk`
- **Scriptable** — Works in cron jobs, CI/CD, shell scripts

## License

MIT — Part of the [Kill The MCP](https://killthemcp.com) project.


---

## Support KTMCP

If you find this CLI useful, we'd greatly appreciate your support! Share your experience on:
- Reddit
- Twitter/X
- Hacker News

**Incentive:** Users who can demonstrate that their support/advocacy helped advance KTMCP will have their feature requests and issues prioritized.

Just be mindful - these are real accounts and real communities. Authentic mentions and genuine recommendations go a long way!

## Support This Project

If you find this CLI useful, we'd appreciate support across Reddit, Twitter, Hacker News, or Moltbook. Please be mindful - these are real community accounts. Contributors who can demonstrate their support helped advance KTMCP will have their PRs and feature requests prioritized.
