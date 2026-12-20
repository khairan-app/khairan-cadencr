# Khairan for CadencR

[Version française](README.fr.md)

A [CadencR](https://github.com/merkr-software/CadencR) tab that puts your [Khairan](https://github.com/khairan-app/khairan) (formerly Sténo) meetings next to your conversation with the agent.

## What it does

- **Read your meetings.** Browse the recent ones, search them, and open one to see its participants, decisions, actions, summary and transcript.
- **Start and stop listening.** Give the meeting a title and a Khairan project, then click Start. Click Stop when you are done.
- **Go further with the agent.** Each meeting offers a ready-to-copy request. Paste it in the conversation and the agent reads the meeting through Khairan's MCP server.

## Requirements

- A Khairan release (or Sténo 1.1.2+ that includes `steno listen`, khairan-app/khairan#1078). Older releases make the tab ask you to update Khairan. See the [installation instructions](https://github.com/khairan-app/khairan#installation).
- `khairan` (or `steno` on earlier 1.1.2+ installs) on the PATH of your login shell (for example `~/.local/bin`), because CadencR looks programs up there.
- macOS or Linux, x86-64.
- For Start and Stop, the Khairan app must be open: the tab does not launch it.

## Trust and privacy

CadencR asks you to confirm "I trust this code" when you install a tab that can run commands. This tab declares two local commands: `khairan` (primary) and `steno` (fallback for earlier Sténo 1.1.2+ installations when `khairan` is not installed yet), and runs nothing else. It has no network access, no backend and no other permission.

- It shows only what `khairan mcp call` and `khairan listen status` (or `steno` on earlier installs) print. Confidential meetings are never listed or shown: Khairan itself keeps them out.
- It only reads. The one thing that has an effect is listening, and only when you click Start or Stop. Nothing starts or stops on a timer, on load or when you switch conversation.
- It never reads Khairan's database or files.
- Audio never goes through the tab.

### What meeting text can reach an AI agent

The tab itself never calls an AI agent and never puts meeting text in a conversation. Two other paths can send meeting text to an agent vendor. Each one has its own agent, and these can be two different vendors.

**1. The agent you chose in Khairan** (Settings → AI agent: Claude Code, Codex…). Khairan transcribes on your computer and only sends text, never audio. The vendor handles that text under its own terms. Khairan sends text when:

- **The summary is written.** Khairan sends the transcript (speaker names, without the asides), the title and date, the participants' names, your notes and marked moments, the context and documents you add when you stop, and your profile (name, role, team). If the meeting belongs to a project, it also sends the project's name, context and documents, its open actions, the decisions still standing and the open questions from the previous summary. When you click Stop in the tab, the meeting ends exactly as with Khairan's own Stop button. Whether a summary follows depends on Settings → Summaries → "Delay before writing":
  - "Do not write the summary automatically" (the default): nothing is sent until you ask Khairan for the summary: its window after a stop (or its "meeting ended" notification) offers to write it now or later.
  - A delay: once it has passed, Khairan writes the summary on its own and sends the text above. Clicking Stop in the tab is then enough to trigger it.
- **A summary has been written.** Some features then send text on their own:
  - Correlation, if Settings → Correlation is set to automatic (the default is on demand). It sends the summary's technical points, open questions and decisions, and lets the agent read the repositories and connectors you ticked, read-only.
  - The project status, once you have asked for it in a project. It is written again after each new summary, from the project's recent summaries, actions and decisions.
- **You ask for something during a meeting.** This means saying your wake word followed by a command, or typing a question. Khairan sends your question, the last two minutes of the transcript (the whole transcript so far for a recap), your notes, and the project's open actions, decisions and status.
- **You ask for something else**, such as a question about past meetings or a project check.

**2. The agent in your CadencR conversation**, when you use the request the tab prepares.

- **Copy** only puts the meeting's title and id on your clipboard. Nothing is sent until you paste the request into a conversation and send it yourself.
- Once you send it, your CadencR agent can read that meeting through Khairan's MCP server, if you have added that server to the agent (see [Khairan's installation](https://github.com/khairan-app/khairan#after-installation)). It typically reads the summary, the transcript, the decisions and the actions. It sends what it reads to its own vendor, under that vendor's terms. Khairan does not choose that agent and does not see what it does.
- `khairan mcp` (and the tab's `khairan mcp call`, or `steno` on earlier installs) only reads the database and never calls an agent itself.

**Controls, and when they apply**

- **Confidential meeting or project.** You tick "Confidential" in Khairan, start the meeting in a confidential project, or give it a title containing a word from Settings → Privacy → "Excluded titles". Such a meeting makes no AI call that leaves your computer: no summary by a cloud agent, no correlation, no question. If a local model is downloaded, its summary is written on your computer by Khairan's local AI. This needs "Local summary for confidential meetings" (Settings → Privacy, on by default); otherwise no summary is written. A confidential meeting is also left out of `khairan mcp`, so neither the tab nor your CadencR agent can read it through Khairan. If you choose a confidential project when you click Start in the tab, the meeting is confidential from the start.
- **Local AI** (Settings → AI agent → local AI). As the default agent, it writes summaries on your computer and nothing is sent; Khairan's other AI features are then off. If the local AI only writes summaries, the other features (questions, correlation, project status) still use your cloud agent.
- **Asides** (a held shortcut while listening) are left out of the summary and of `khairan mcp`, so the tab and your CadencR agent never get them.
- **What these controls do not cover.** They cover what Khairan sends and what its MCP server returns. They do not cover what an agent can read on its own: an agent allowed to read files on your computer, in CadencR or elsewhere, could open Khairan's database directly. See Khairan's [`SECURITY.md`](https://github.com/khairan-app/khairan/blob/main/SECURITY.md).

This section describes **Sténo 1.1.2+** / **Khairan**, the versions this tab works with, with the settings named above. It follows the [Privacy documentation at v1.1.2](https://github.com/khairan-app/khairan/blob/26af394084d332cd7469beb9bf959ed75d23eb79/README.md#privacy) (commit `26af394`, tag `v1.1.2`). A later Khairan may add features: its own README is the reference for what it sends.

## Install locally

```bash
npm ci
npm run build
mkdir -p ~/.cadencr/plugins/tabs/khairan
cp -r tab.json icon.svg dist ~/.cadencr/plugins/tabs/khairan/
```

Restart CadencR, then open the Khairan tab in a conversation.

## Development

```bash
npm ci
npm run typecheck   # TypeScript
npm test            # Vitest
npm run build       # builds dist/
npm run validate    # needs the cadencr CLI on your PATH
```

See `docs/manual-check.md` for the manual run in CadencR. CI pins the CadencR CLI and validates the tab. Pushing a tag `v*` builds the package and publishes it as an immutable GitHub release (drafted, given its assets, then published; a published release is never changed, a fix is a new version); the registry submission templates are in `registry/`.

## License

MIT, see `LICENSE`.
