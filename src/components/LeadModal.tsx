import type { LeadFormValues } from '../types'
import { LeadForm } from './LeadForm'
import styles from './LeadModal.module.css'
import { formatPrice } from '../utils/formatPrice'
import { useEffect } from 'react'


interface LeadModalProps {
    total: number
    onClose: () => void
    onSubmit: (values: LeadFormValues) => void
}

export function LeadModal({ total, onClose, onSubmit }: LeadModalProps) {
    useEffect(() => {
        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === 'Escape') {
                onClose()
            }
        }
        window.addEventListener('keydown', handleKeyDown)

        return () => {
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [onClose])

    return (
        <div className={styles.overlay}>
            <div
                className={styles.modal}
                role="dialog"
                aria-modal="true"
                aria-labelledby="lead-modal-title"
            >

                <button
                    type="button"
                    className={styles.close}
                    onClick={onClose}
                    aria-label="Закрити"
                >
                    &times;
                </button>
                <h2 id="lead-modal-title">Заявка</h2>
                <p className={styles.total}>Разом: {formatPrice(total)}</p>
                <LeadForm onSubmit={onSubmit} />
            </div>

        </div >
    )
}