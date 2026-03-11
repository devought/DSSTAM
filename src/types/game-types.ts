export type GameState =
	| 'IDLE'
	| 'REGISTRATION'
	| 'WAITING-HOST'
	| 'WAITING-PLAYER'
	| 'ANSWER_REVEAL'

export type Player = {
	name: string
	isEliminated: boolean
	isAfk: boolean
	hasLife: boolean
	hasCheck: boolean
}

export type Round = {
	number: number
	question: string
	hostAnswer: string | null
	answers: Map<bigint, string>
	eliminatedId: bigint | null
}

export type Game = {
	chatId: bigint
	state: GameState
	players: Map<bigint, Player>
	hostId: bigint
	rounds: Round[]
	currentRound: number
	winnerId: bigint | null
}
