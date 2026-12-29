import type { SavedLead } from '../types'
import { formatPrice } from '../utils/formatPrice'
import styles from './SuccessScreen.module.css'

interface SuccessScreenProps {
    lead: SavedLead
    onReset: () => void
}

export function SuccessScreen({ lead, onReset }: SuccessScreenProps) {
    return (
        <section className={styles.success}>
            <h2>Заявку прийнято</h2>
            <p>Дякуємо, <span className={styles.userName}>{lead.name}</span>. Ми зв'яжемося з вами найближчим часом</p>
            <p className={styles.total}>Сума замовлення: {formatPrice(lead.quote.total)}</p>
            {lead.comment && <p>Коментар: {lead.comment}</p>}
            <button type="button" className={styles.reset} onClick={onReset}>Нове замовлення</button>
        </section>
    )
}