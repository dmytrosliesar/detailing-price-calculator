import type { CarClass, Service } from '../types'

export const CAR_CLASSES: CarClass[] = [
    {
        id: 'sedan',
        name: 'Седан',
        multiplier: 1,
        description: 'Базовий коефіцієнт 1.0',
    },
    {
        id: 'crossover',
        name: 'Кросовер',
        multiplier: 1.2,
        description: 'Базовий коефіцієнт 1.2',
    },
    {
        id: 'suv',
        name: 'Позашляховик',
        multiplier: 1.4,
        description: 'Базовий коефіцієнт 1.4',
    },

]


export const SERVICES: Service[] = [
    {
        id: 'wash',
        name: 'Комплексне миття',
        price: 800,
        kind: 'main',
        description: 'Миття кузова, прибирання салону, килимки і сушка.',
    },
    {
        id: 'interior',
        name: 'Хімчистка салону',
        price: 2500,
        kind: 'main',
        description: 'Сидіння, стеля, підлога, пластик і багажник.',
    },
    {
        id: 'polish',
        name: 'Полірування кузова',
        price: 4000,
        kind: 'main',
        description: 'Прибирає дрібні подряпини і повертає блиск.',
    },

    {
        id: 'ceramic',
        name: 'Кераміка',
        price: 7000,
        kind: 'main',
        description: 'Захищає кузов від корозії і підвищує блиск на довгий час.',
    },
    {
        id: 'antirain',
        name: 'Антидощ',
        price: 600,
        kind: 'extra',
        description: 'Водовідштовхувальне покриття скла.',
    },
    {
        id: 'bitumen',
        name: 'Зняття бітуму',
        price: 1000,
        kind: 'extra',
        description: 'Очищення кузова від бітумних плям.',
    },
]

export const MAIN_SERVICES = SERVICES.filter(service => service.kind === 'main')
export const EXTRA_SERVICES = SERVICES.filter(service => service.kind === 'extra')

