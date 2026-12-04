# Comms-Plus

A Tampermonkey script for [Torn](https://www.torn.com) that makes writing in the forum, mail and chat easier.

**Install:** https://raw.githubusercontent.com/Eaglewing91/comms-plus/main/Comms-Plus.user.js

## Features

**Forum and mail**
- 😀 **Emotes:** about 5,400 emotes from [emoji.gg](https://emoji.gg), with search, categories and your recent picks. Animated emotes play in the picker.
- 🧱 **Blocks:** Gradient banner, Heading, Callout box, Quote box, Badges, Side-by-side boxes, Table, Divider, Picture with caption, Video or music (YouTube and SoundCloud) and Spoiler. Each opens an editor with colours, quick sets and a live preview.
- **My blocks:** save a styled block and reuse it with one tap.
- **Check post:** lists anything Torn will remove or block before you post, and fixes the simple cases.

**Mail only**
- 📋 **Templates:** save a mail and its subject and fill it back in later. Rename, delete, and share a set with your faction or company using a share code.

**Chat**
- 😀 **Emoji** picker with search, in every chat window.

Nothing is ever posted or sent for you. Everything only fills in the box you are writing in.

## Terms of use

| | |
|---|---|
| **Data Storage** | Only locally: recent emoji, your blocks and templates, and a copy of emoji.gg's emote list (refreshed daily) |
| **Data Sharing** | Nobody. GitHub or emoji.gg only receive a plain request for the public emote list ([emoji.gg terms](https://emoji.gg/terms)) |
| **Purpose of Use** | Public community tools [emoji, blocks and templates for posts and mail] |
| **Key Storage & Sharing** | Not stored / Not shared (no API key used) |
| **Key Access Level** | None |

## Rules

- No requests to Torn and no Torn API calls. The script only reads and changes the page you are on.
- Emote list: a copy of emoji.gg's public list kept in this repo (`emotes.tsv`, refreshed daily by a GitHub Action), with emoji.gg itself as a backup. Emote pictures load from emoji.gg. NSFW emotes are left out.
- Shared template codes are cleaned to the HTML Torn allows before use.

## Credits

- Emotes: [emoji.gg](https://emoji.gg) and the people who made and submitted them. They stay on emoji.gg; the script only links to them.
- Emoji names and search words: [gemoji](https://github.com/github/gemoji) by GitHub (MIT, see `NOTICE`).
- Block designs and Torn's HTML rules: "The Torn HTML Handbook" forum guide by zachwozn.

By Eaglewing [571041]
