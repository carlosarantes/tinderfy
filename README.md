# Tinderfy

Tinderfy is an experimental TypeScript/Puppeteer project for browser-based
Tinder automation. It opens Google Chrome with a persistent profile, navigates
to Tinder, and provides a terminal menu for liking profiles or starting the
profile-analysis flow.

The project also contains an OpenAI player implementation that can:

- Analyze one or more Tinder profile screenshots.
- Extract profile details with a Zod-validated response.
- Generate short, personalized opening messages in Brazilian Portuguese.
- Reuse or create the `tinder-profile-analyzer-v2` OpenAI skill.

At the moment, only liker mode is implemented in the application entry point.
Ice-breaker sending and the Claude-style player are not implemented.

## Project structure

```text
index.ts                         Terminal entry point and mode selection
src/
  constants/                     Tinder URLs and selectors
  contracts/                     Shared Player interface
  dto/                           Zod schemas and inferred profile types
  services/
    crawlers/Puppy.ts            Puppeteer browser automation
    players/DonJuan.ts           OpenAI profile analysis and messages
    players/DiCaprio.ts          Placeholder alternative player
  skills/flirty/                 OpenAI skill instructions and references
  utils/                         Image, text, and timing helpers
temp/                            Generated screenshots
browser_data/                    Persistent Chrome profile data
```

## Requirements

- Node.js 18 or newer
- npm
- Google Chrome available on the system
- A valid Tinder account and active browser login
- An OpenAI API key for the optional `DonJuan` player

## Installation

```powershell
npm install
```

Create a `.env` file in the project root:

```env
OPEN_AI_KEY=your-openai-api-key
```

The file is ignored by Git. The `CLAUDE_API_KEY` variable is not used by the
current implementation.

## Running the project

```powershell
npm start
```

For development mode with automatic restarts:

```powershell
npm run dev
```

When it starts, Tinderfy:

1. Launches Chrome in headed mode.
2. Opens the persistent `browser_data/` user profile.
3. Grants geolocation permission for Tinder.
4. Opens `https://tinder.com/app/recs`.
5. Prompts you to choose liker or ice-breaker mode.

### Liker mode

Liker mode waits briefly, then repeatedly locates and clicks the configured
Tinder like button. It has no automatic profile analysis or approval logic.

Like-button selectors are stored in
[`src/constants/tinder_selectors.ts`](src/constants/tinder_selectors.ts) and
may need to be updated if Tinder changes its DOM.

### Ice-breaker mode

Ice-breaker mode currently calls `Puppy.sendMessage()`, which is not
implemented and throws an error. The separate `DonJuan` player contains the
underlying OpenAI implementation but is not currently connected to `index.ts`.

## OpenAI player

The `DonJuan` implementation in
[`src/services/players/DonJuan.ts`](src/services/players/DonJuan.ts) uses:

- `gpt-5.2` with Zod structured output for profile image analysis.
- `gpt-5.4` for generating a single short opener in Brazilian Portuguese.
- `src/skills/flirty.zip` when creating the `tinder-profile-analyzer-v2`
  OpenAI skill.

The profile output includes name, age, job, height, zodiac, gender, interests,
city, bio, looking-for status, distance, lifestyle details, music anthem,
additional facts, and a nullable sex probability.

On first use, `DonJuan.learnIt()` searches for an existing skill with that name.
If none exists, it uploads `src/skills/flirty.zip` to create one.

## Data and privacy

Browser session data is stored in `browser_data/`, which is ignored by Git.
Screenshots and other temporary data belong in `temp/`, which is also ignored.

If profile screenshots are passed to `DonJuan`, they are converted to base64
data URLs and sent to OpenAI. Use the project only if you understand and accept
the privacy implications and OpenAI's data-processing terms.

## Responsible use

Use Tinderfy only with accounts and profiles you are authorized to interact
with. Automated liking or messaging may violate Tinder's terms or local rules.
Keep human review and consent in the workflow, and do not use the project to
impersonate, deceive, harass, or spam people.
