import { db } from '../database'
import type { GameResult, UserData } from '../types/user-types'

export const syncUserData = async function (data: UserData) {
	const { tgId, username, firstName, lastName } = data

	await db.user.upsert({
		where: { tgId },
		update: {
			username,
			firstName,
			lastName
		},
		create: {
			tgId,
			username,
			firstName,
			lastName
		}
	})
}

export const syncUserStatistics = async function (
	tgId: bigint,
	result: GameResult
) {
	await db.user.update({
		where: { tgId },
		data: {
			wins: result == 'Winner' ? { increment: 1 } : undefined,
			losses: result == 'Loser' ? { increment: 1 } : undefined,
			hosts: result == 'Host' ? { increment: 1 } : undefined
		}
	})
}
