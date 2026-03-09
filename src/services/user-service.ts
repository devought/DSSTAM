import type { Context } from 'grammy'

import { db } from '../shared'
import { CATEGORY_MAP, CHECK_PRICE, LIFE_PRICE } from '../static/constants'
import type { ActionResult, GameResult } from '../types'

export const syncUserData = async function (ctx: Context) {
	if (!ctx.from) return
	if (ctx.from.is_bot) return

	const { id, username, first_name, last_name } = ctx.from

	await db.user.upsert({
		where: { tgId: BigInt(id) },
		update: {
			username,
			firstName: first_name,
			lastName: last_name,
			updatedAt: new Date()
		},
		create: {
			tgId: BigInt(id),
			username,
			firstName: first_name,
			lastName: last_name
		}
	})
}

export const syncUserStats = async function (tgId: bigint, res: GameResult) {
	await db.user.update({
		where: { tgId },
		data: {
			wins: res === 'Winner' ? { increment: 1 } : undefined,
			losses: res === 'Loser' ? { increment: 1 } : undefined,
			hosts: res === 'Host' ? { increment: 1 } : undefined
		}
	})
}

export const setQuestionCategories = async function (
	tgId: bigint,
	numbers: number[]
) {
	const categories = numbers
		.filter((n) => CATEGORY_MAP[n] !== undefined)
		.map((n) => CATEGORY_MAP[n]!)

	await db.user.update({
		where: { tgId },
		data: { questionCategories: categories }
	})
}

export const buyLife = async function (tgId: bigint): Promise<ActionResult> {
	const user = await db.user.findUnique({ where: { tgId } })
	if (!user) return { success: false, message: 'Неизвестная ошибка' }
	if (user.balance < LIFE_PRICE)
		return { success: false, message: 'Недостаточно баланса' }

	await db.user.update({
		where: { tgId },
		data: {
			balance: { decrement: LIFE_PRICE },
			lives: { increment: 1 }
		}
	})

	return { success: true, message: 'Предмет куплен' }
}

export const buyCheck = async function (tgId: bigint): Promise<ActionResult> {
	const user = await db.user.findUnique({ where: { tgId } })
	if (!user) return { success: false, message: 'Неизвестная ошибка' }
	if (user.balance < CHECK_PRICE)
		return { success: false, message: 'Недостаточно баланса' }

	await db.user.update({
		where: { tgId },
		data: {
			balance: { decrement: CHECK_PRICE },
			checks: { increment: 1 }
		}
	})

	return { success: true, message: 'Предмет куплен' }
}
