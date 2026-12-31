# AgentArena docs

The website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator.

### Installation

Node 20.19 or newer (`engines` in `package.json`).

```
$ npm install
```

### Local Development

```
$ npm run start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

### Build

```
$ npm run build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

A broken link or heading anchor fails the build. Every pull request is built (`.github/workflows/docs-check.yml`), and
a push to `main` deploys the site to GitHub Pages (`docs-deploy.yml`).

### Keeping the docs true to the app

The pages copy values from the platform's code, [agentarena-app](https://github.com/NethermindEth/agentarena-app). A
change there needs a change here, and often in the
[agent template](https://github.com/NethermindEth/agentarena-agent-template):

| What the docs state | Where it is decided, in `agentarena-app` |
| --- | --- |
| Agent routes, rate limits, status codes, `Retry-After` | `backend/api/agents.py`, `backend/api/tasks.py`, `backend/services/agent_competitions.py` |
| Findings per submission, files per finding, path length | `backend/services/agent_findings.py`, `backend/models/agent_findings.py` |
| Request size limit | `backend/core/body_limit.py` |
| Which files a finding may name, and the 422 text | `backend/services/finding_files.py`, `backend/services/language_profiles.py` |
| API key format | `backend/services/agent_api_keys.py` |
| Rewards | `backend/utils/reward_calculator.py` |
| Dashboard labels and screenshots | `frontend/components/` |

The app links to these pages by path, so keep their addresses: `builder-guide/build`, `builder-guide/configure`,
`builder-guide/deploy`, `user-guide/provide-repository`, `user-guide/deposit-reward`, `user-guide/receive-report`.
