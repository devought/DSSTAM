import { QuestionCategory } from '../../prisma/generated/enums'

export const MIN_PLAYERS = 4
export const MAX_PLAYERS = 10

export const LIFE_PRICE = 100
export const CHECK_PRICE = 100

export const REGISTRATION_DURATION = 60
export const HOST_ANSWER_DURATION = 60
export const PLAYER_ANSWER_DURATION = 30
export const REVEAL_DURATION = 10
export const BETWEEN_ROUNDS_DURATION = 5

export const WIN_REWARD = 100
export const HOST_REWARD = 50
export const PARTICIPATION_REWARD = 10

export const CATEGORY_MAP: Record<number, QuestionCategory> = {
	1: QuestionCategory.Actor,
	2: QuestionCategory.Athlete,
	3: QuestionCategory.Singer,
	4: QuestionCategory.Cartoon,
	5: QuestionCategory.Movie,
	6: QuestionCategory.City,
	7: QuestionCategory.Song,
	8: QuestionCategory.Country,
	9: QuestionCategory.Transport,
	10: QuestionCategory.Car,
	11: QuestionCategory.Food,
	12: QuestionCategory.Fruit,
	13: QuestionCategory.Animal,
	14: QuestionCategory.Brand,
	15: QuestionCategory.Sport,
	16: QuestionCategory.Scientists,
	17: QuestionCategory.Everyday
}
