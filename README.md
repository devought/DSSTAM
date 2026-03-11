# DSSTAM - Don't Say Same Thing As Me

A Telegram group game where players must avoid matching the host's answer.

## How to Play

- One player is randomly chosen as the host each round
- The host picks a question and secretly writes their answer
- Other players take turns answering in chat - all answers must be unique
- Any player whose answer matches the host's answer is **eliminated**
- The last player standing wins

## Power-ups

- ❤️ **Life** - absorbs one elimination, purchasable via balance
- 🔍 **Check** - allows to check host's answer during the round

## Commands

| Command    | Description                          |
| ---------- | ------------------------------------ |
| `/start`   | Welcome message and game rules       |
| `/game`    | Start a new game (group only)        |
| `/cancel`  | Cancel the current game (admin only) |
| `/profile` | View your profile and balance        |

## Requirements

- Bot must be added to a group chat
- Group chat need to have access to the bot
- Bot must have **admin privileges** (ban, restrict, delete messages)
- Minimum **4 players** to start a game

## Stack

- [Bun](https://bun.sh) - runtime & package manager
- [grammY](https://grammy.dev) - Telegram bot framework
- [Prisma](https://prisma.io) - database ORM
- PostgreSQL - database
