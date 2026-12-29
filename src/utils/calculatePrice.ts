import type { CarClass, Service, QuoteLine, Quote } from '../types'

function toQuoteLines(services: Service[], selectedIds: string[]): QuoteLine[] {
    return services
        .filter(service => selectedIds.includes(service.id))
        .map(service => ({
            id: service.id,
            name: service.name,
            price: service.price,
        }))
}

function sumPrices(lines: QuoteLine[]): number {
    return lines.reduce((total, line) => total + line.price, 0)
}

export function calculatePrice(
    carClass: CarClass | null,
    selectedServiceIds: string[],
    selectedExtraIds: string[],
    catalog: Service[],
): Quote | null {
    if (!carClass || selectedServiceIds.length === 0) {
        return null
    }


    const mainServices = catalog.filter(service => service.kind === 'main')
    const extraServices = catalog.filter(service => service.kind === 'extra')

    const services = toQuoteLines(mainServices, selectedServiceIds)
    const extras = toQuoteLines(extraServices, selectedExtraIds)

    const servicesSubtotal = sumPrices(services)
    const extrasSubtotal = sumPrices(extras)

    const total = Math.round(servicesSubtotal * carClass.multiplier + extrasSubtotal)

    return {
        carClass,
        services,
        extras,
        servicesSubtotal,
        extrasSubtotal,
        total,
        multiplier: carClass.multiplier,
    }
}