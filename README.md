# Bithumb Trade King Tracker Bot

Discord bot that tracks a configured nickname’s ranks and volumes across Bithumb leagues 1051–1075, stores daily snapshots (`data/YYYY-MM-DD.json`), and shows day-over-day deltas in embeds.

## Requirements
- Node.js 18+
- Discord bot token & client ID (for slash command registration)
- No extra API keys (public endpoints only)

## Environment variables
- `DISCORD_TOKEN`: Discord bot token
- `DISCORD_CLIENT_ID`: Application client ID
- `DISCORD_GUILD_ID`: Optional test guild ID (faster command registration). Leave empty for global.
- `TARGET_NICKNAME`: Nickname to track
- `AUTO_FETCH_MINUTES`: Auto snapshot interval (default 30)

## Setup (local or EC2)
```bash
git clone https://github.com/M00M00M00/bithumb_trade_king_contest_tracker.git
cd bithumb_trade_king_contest_tracker
cp .env.example .env   # fill values
npm install
npm run register       # slash command registration (seconds for guild, minutes for global)
npm start              # run bot + auto snapshots
```

### Manual snapshot
```bash
npm run fetch
```
Creates/updates today’s file and compares against the previous day (or latest available past day).

## Discord usage
- `/rank`: Fetches live data for leagues 1051–1075, saves today’s snapshot, and renders rank/volume deltas plus totals in an embed. Outside Top50 or API errors are shown as “미노출”/“N/A”/error text.

## EC2 deployment tips
1) Install Node 18 (e.g., via nvm).  
2) Clone repo and create `.env`.  
3) Register commands: `npm run register` (recommend using a guild ID).  
4) Process management: `pm2 start npm --name bithumb-bot -- start` (or systemd running `npm start`).  
5) Snapshots stay in `data/*.json`; add your own backup/sync if needed.

## Project structure
- `src/commands/rank.js`: Slash command and embed formatting
- `src/service.js`: Fetch + snapshot save/compare
- `src/fetcher.js`: Bithumb API calls
- `src/storage.js`: Daily JSON snapshots
- `scripts/registerCommands.js`: Slash command registration
- `scripts/fetchNow.js`: Manual snapshot
