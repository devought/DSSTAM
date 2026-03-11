import { db } from '../database'
import type { GroupData } from '../types/group-types'

export const syncGroupData = async function (data: GroupData) {
	const { tgId, title, inviteLink } = data

	await db.group.upsert({
		where: { tgId },
		update: {
			title,
			inviteLink
		},
		create: {
			tgId,
			title,
			inviteLink
		}
	})
}
