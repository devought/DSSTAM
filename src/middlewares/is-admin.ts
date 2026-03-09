import type { Context, NextFunction } from 'grammy'

export const isBotAdmin = async function (ctx: Context, next: NextFunction) {
	if (!ctx.from) return

	const admins = process.env.TELEGRAM_ADMIN_ID
	if (!admins) throw new Error('TELEGRAM_ADMIN_ID env not found')

	const isBotAdmin = admins.split(' ').map(Number).includes(ctx.from.id)
	if (isBotAdmin) return await next()
}

export const isGroupAdmin = async function (ctx: Context, next: NextFunction) {
	if (!ctx.from || !ctx.chat) return
	if (ctx.chat.type === 'private') return await next()

	const member = await ctx.api.getChatMember(ctx.chat.id, ctx.from.id)
	const isGroupAdmin = ['administrator', 'creator'].includes(member.status)
	if (isGroupAdmin) return await next()
}

export const isAdmin = async function (ctx: Context, next: NextFunction) {
	if (!ctx.from || !ctx.chat) return

	const admins = process.env.TELEGRAM_ADMIN_ID
	if (!admins) throw new Error('TELEGRAM_ADMIN_ID env not found')

	const isBotAdmin = admins.split(' ').map(Number).includes(ctx.from.id)
	if (isBotAdmin) return await next()

	const member = await ctx.api.getChatMember(ctx.chat.id, ctx.from.id)
	const isGroupAdmin = ['administrator', 'creator'].includes(member.status)
	if (isGroupAdmin) return await next()
}
