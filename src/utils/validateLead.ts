import type { LeadFormValues, LeadFormErrors } from '../types'

export function validateLead(values: LeadFormValues): LeadFormErrors {
    const errors: LeadFormErrors = {}

    const name = values.name.trim()
    const phone = values.phone.trim()
    const comment = values.comment.trim()

    if (name.length < 2) {
        errors.name = 'Вкажіть ім\'я, щонайменше 2 символи'
    } else if (name.length > 40) {
        errors.name = 'Ім\'я має бути до 40 символів'
    } else if (!/^[\p{L}]+(?:[ '\-’][\p{L}]+)*$/u.test(name)) {
        errors.name = 'Ім\'я може містити лише літери, пробіл, дефіс і апостроф'
    } else {
        const letters = name.replace(/[^\p{L}]/gu, '').toLowerCase()
        const firstLetter = letters[0]

        if (letters.split('').every(letter => letter === firstLetter)) {
            errors.name = 'Вкажіть справжнє ім\'я'
        }
    }

    if (!/^(\+380\d{9}|0\d{9})$/.test(phone)) {
        errors.phone = 'Вкажіть телефон у форматі +380XXXXXXXXX або 0XXXXXXXXX'
    }
    if (comment.length > 300) {
        errors.comment = 'Коментар не може бути більше 300 символів'
    }
    return errors
}