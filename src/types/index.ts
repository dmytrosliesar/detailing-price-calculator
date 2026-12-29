export type CarClassId = 'sedan' | 'crossover' | 'suv'

export type ServiceKind = 'main' | 'extra'

export interface CarClass {
    id: CarClassId
    name: string
    multiplier: number
    description: string
}

export interface Service {
    id: string
    name: string
    price: number
    kind: ServiceKind
    description: string
}

export interface QuoteLine {
    id: string
    name: string
    price: number
}

export interface Quote {
    carClass: CarClass
    services: QuoteLine[]
    extras: QuoteLine[]
    servicesSubtotal: number
    extrasSubtotal: number
    total: number
    multiplier: number
}

export interface LeadFormValues {
    name: string
    phone: string
    comment: string
}

export interface LeadFormErrors {
    name?: string
    phone?: string
    comment?: string
}

export interface SavedLead {
    name: string
    phone: string
    comment: string
    createdAt: string
    quote: Quote
}

