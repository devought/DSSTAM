import type { Context } from 'grammy'

import { syncGroupData } from '../services'
import { syncUserData } from '../services/user-service'

export const startCommand = async function (ctx: Context) {
	if (!ctx.chat || !ctx.from) return

	if (ctx.chat.type === 'private') {
		await syncUserData(ctx)
		await ctx.reply(
			`🌿 <b>Добро пожаловать!</b>\n\n` +
				`Игра, где нужно <b>не совпасть с ведущим</b>.\n\n` +
				`<b>Как играть:</b>\n` +
				`• Ведущий выбирается случайно из игроков\n` +
				`• Каждый раунд ведущий задаёт вопрос и втайне выбирает ответ\n` +
				`• Остальные игроки отвечают поочередно — все ответы должны быть уникальны\n` +
				`• Тот, чей ответ совпал с ответом ведущего — <b>выбывает</b>\n` +
				`• Побеждает последний оставшийся игрок\n\n` +
				`<b>Покупки:</b>\n` +
				`❤️ <b>Жизнь</b> — поглощает одно выбывание\n` +
				`🔍 <b>Чек</b> — показывает ответ ведущего\n\n` +
				`<b>Команды:</b>\n` +
				`/game — начать новую игру\n` +
				`/profile — ваш профиль и баланс\n` +
				`/categories — настроить категории вопросов\n` +
				`/random — получить случайный вопрос\n`,
			{ parse_mode: 'HTML' }
		)
		return
	}

	if (ctx.chat.type !== 'channel') {
		const botMember = await ctx.api.getChatMember(ctx.chat.id, ctx.me.id)
		const isAdmin = botMember.status === 'administrator'
		await syncGroupData(ctx)

		if (!isAdmin) {
			await ctx.reply(
				`⚠️ <b>Требуются права администратора!</b>\n\n` +
					`Назначьте бота администратором группы чтобы начать.\n\n` +
					`<b>Необходимые права:</b>\n` +
					`• Блокировка пользователей\n` +
					`• Удаление сообщений\n` +
					`• Ограничение участников`,
				{ parse_mode: 'HTML' }
			)
			return
		}

		await ctx.reply(
			`🌿 <b>DSSTAM готов к игре!</b>\n\n` +
				`<b>Команды:</b>\n` +
				`/game — начать новую игру\n` +
				`/cancel — отменить текущую игру\n`,
			{ parse_mode: 'HTML' }
		)
	}
}
