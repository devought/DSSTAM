import type { Context } from 'grammy'

import { db } from '../shared'

export const syncGroupData = async function (ctx: Context) {
	if (!ctx.chat) return

	const { id, title } = ctx.chat

	await db.group.upsert({
		where: { tgId: BigInt(id) },
		update: {
			title,
			updatedAt: new Date()
		},
		create: {
			tgId: BigInt(id),
			title
		}
	})
}
