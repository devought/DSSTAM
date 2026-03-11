import type { Context, NextFunction } from 'grammy'

import { db } from '../database'

export const checkGroupAccess = async function (
	ctx: Context,
	next: NextFunction
) {
	if (!ctx.from || !ctx.chat) return
	if (ctx.chat.type === 'private') return await next()

	const group = await db.group.findUnique({
		where: { tgId: BigInt(ctx.chat.id) },
		select: { hasAccess: true }
	})

	if (group?.hasAccess) return await next()
	ctx.reply('Ваша группа не имеет доступ к боту')
}
