import { Bot } from 'grammy'

import { startCommand } from './commands/start-command'
import { checkGroupAccess } from './middlewares/group-access'

const token = process.env.TELEGRAM_BOT_TOKEN
if (!token) throw new Error('TELEGRAM_BOT_TOKEN not found')

export const bot = new Bot(token)

const start = async () => {
	bot.catch((err) => console.error('Bot error:', err))

	bot.use(checkGroupAccess)

	bot.command('start', startCommand)

	await bot.start({
		onStart: (info) => console.log(`Bot @${info.username} is running`)
	})
}

start()
