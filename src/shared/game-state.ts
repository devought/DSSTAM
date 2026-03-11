import type { Game } from '../types/game-types'

export const activeGames = new Map<bigint, Game>() // group - game
