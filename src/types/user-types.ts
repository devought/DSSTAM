export type UserData = {
	tgId: bigint
	username?: string
	firstName: string
	lastName?: string
}

export type ActionResult = { success: boolean; message: string }
export type GameResult = 'Winner' | 'Loser' | 'Host'
