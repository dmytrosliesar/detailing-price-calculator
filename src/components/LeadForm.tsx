import { useState, type FormEvent } from 'react'
import type { LeadFormValues } from '../types'
import { validateLead } from '../utils/validateLead'
import styles from './LeadForm.module.css'

interface LeadFormProps {
    onSubmit: (values: LeadFormValues) => void
}

export function LeadForm({ onSubmit }: LeadFormProps) {
    const [values, setValues] = useState<LeadFormValues>({
        name: '',
        phone: '',
        comment: '',
    })

    const errors = validateLead(values)
    const isValid = Object.keys(errors).length === 0

    function updateField(field: keyof LeadFormValues, value: string) {
        setValues(current => ({
            ...current,
            [field]: value,
        }))
    }
    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        if (!isValid) {
            return
        }

        onSubmit({
            name: values.name.trim(),
            phone: values.phone.trim(),
            comment: values.comment.trim(),
        })
    }

    return (
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <label className={styles.field}>
                Ім'я
                <input
                    type="text"
                    name="name"
                    placeholder="Ім'я"
                    autoComplete="name"
                    value={values.name}
                    onChange={event => updateField('name', event.target.value)}
                />
                {values.name.trim() && errors.name && (
                    <span className={styles.error}>{errors.name}</span>
                )}
            </label>

            <label className={styles.field}>
                Телефон
                <input
                    type="tel"
                    name="phone"
                    placeholder="Телефон"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={event => updateField('phone', event.target.value)}
                />
                {values.phone.trim() && errors.phone && (
                    <span className={styles.error}>{errors.phone}</span>
                )}
            </label>

            <label className={styles.field}>
                Коментар
                <textarea
                    name="comment"
                    placeholder="Коментар"
                    rows={3}
                    value={values.comment}
                    onChange={event => updateField('comment', event.target.value)}
                />
                {errors.comment && (
                    <span className={styles.error}>{errors.comment}</span>
                )}
            </label>

            <button type="submit" className={styles.submit} disabled={!isValid}>Залишити заявку</button>
        </form>
    )
}