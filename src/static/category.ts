import { QuestionCategory } from '../../prisma/generated/enums'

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

export const CATEGORY_NAMES: Record<QuestionCategory, string> = {
	Actor: 'Актёры',
	Athlete: 'Спортсмены',
	Singer: 'Певцы',
	Cartoon: 'Мультфильмы',
	Movie: 'Фильмы',
	City: 'Города',
	Song: 'Песни',
	Country: 'Страны',
	Transport: 'Транспорт',
	Car: 'Машины',
	Food: 'Еда',
	Fruit: 'Фрукты',
	Animal: 'Животные',
	Brand: 'Бренды',
	Sport: 'Спорт',
	Scientists: 'Учёные',
	Everyday: 'Бытовые вещи'
}
