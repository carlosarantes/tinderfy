# Tinderfy

Tinderfy is an experimental TypeScript project that combines Puppeteer with the OpenAI Responses API to capture a Tinder profile screenshot, analyze it, and generate a short, personalized opening message in Brazilian Portuguese.

The project currently:

- Opens Chrome with a persistent browser profile.
- Navigates to Tinder.
- Captures a screenshot into `temp/`.
- Sends the screenshot to OpenAI for structured profile extraction.
- Generates a concise, flirty opening message with the associated OpenAI skill.
- Presents a menu for choosing a liker or ice-breaker mode.

Automated liking, matching, and sending messages are not implemented. The menu and profile selector logic are currently experimental placeholders.

## Project structure

```text
index.ts                         Application entry point
src/
  contracts/                     Service interfaces
  dto/                           Zod schemas and profile types
  services/                      OpenAI profile analysis service
  skills/flirty/                 OpenAI skill files
  utils/                         Image encoding utilities
temp/                            Generated screenshots
browser_data/                    Persistent Chrome profile data
```

## Requirements

- Node.js 18 or newer
- npm
- Google Chrome
- An OpenAI API key with access to the configured models
- A valid Tinder account

## Installation

```bash
npm install
```

Create a `.env` file in the project root:

```env
OPEN_AI_KEY=your-openai-api-key
CLAUDE_API_KEY=
```

The `.env` file is ignored by Git. If an API key has already been exposed or committed, revoke it and create a replacement key.

## Running the project

For normal execution:

```bash
npm start
```

For development with automatic restarts:

```bash
npm run dev
```

The application launches Chrome, opens `https://tinder.com/`, captures the configured profile, for example `temp/Ana Maria.png`, and prints the profile analysis and generated message in the terminal.

The default profile name and screenshot behavior are currently hard-coded in `index.ts`. Update `girlName` and `TEMP_FOLDER` if you want to change the generated filename or output location.

## OpenAI setup

`src/services/DonJuan.ts` uses:

- `gpt-4o` for screenshot and profile analysis
- `gpt-5.2` for opening-message generation
- `src/skills/flirty.zip` as the reusable Tinder profile analysis skill

On first run, the service searches for a skill named `tinder-profile-analyzer-v2`. If it does not exist, it attempts to create the skill from `src/skills/flirty.zip`.

## Data and privacy

Profile screenshots are read locally, converted to data URLs, and sent to OpenAI for analysis. Do not run the project with personal or sensitive data unless you understand and accept the applicable privacy and data-processing terms.

Browser session data is stored in `browser_data/`, screenshots are stored in `temp/`, and both directories are intentionally ignored by Git.

## Responsible use

Use Tinderfy only with accounts and profiles you are authorized to interact with. Automated use of dating platforms may violate service terms or local rules. The project should be used for research and as a human-assisted conversation aid, not to impersonate, deceive, or harass anyone.
