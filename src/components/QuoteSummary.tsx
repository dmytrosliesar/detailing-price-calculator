import type { Quote } from '../types'
import styles from './QuoteSummary.module.css'
import { formatPrice } from '../utils/formatPrice'

interface QuoteSummaryProps {
    quote: Quote | null
    onOpenForm: () => void
}

export function QuoteSummary({ quote, onOpenForm }: QuoteSummaryProps) {
    if (quote === null) {
        return (
            <div className={`${styles.summaryBlock} ${styles.summaryEmpty}`}>
                <h2>Підсумок</h2>
                <aside className={styles.summary}>
                    <p className={styles.emptyHint}>Оберіть клас авто і хоча б одну основну послугу</p>
                </aside>
            </div>
        )
    }

    return (
        <div className={styles.summaryBlock}>
            <h2>Підсумок</h2>
            <aside className={styles.summary}>
                <p>
                    {quote.carClass.name}, коефіцієнт {quote.multiplier}
                </p>
                <h3>Основні послуги</h3>
                <ul className={styles.lineList}>
                    {quote.services.map(line => (
                        <li key={line.id} className={styles.line}>
                            <span>{line.name}</span>
                            <span className={styles.price}>{formatPrice(line.price)}</span>
                        </li>
                    ))}
                </ul>
                {quote.extras.length > 0 && (
                    <>
                        <h3>Додаткові послуги</h3>
                        <ul className={styles.lineList}>
                            {quote.extras.map(line => (
                                <li key={line.id} className={styles.line}>
                                    <span>{line.name}</span>
                                    <span className={styles.price}>{formatPrice(line.price)}</span>
                                </li>
                            ))}
                        </ul>
                    </>
                )}
                <p className={styles.total}>Разом: {formatPrice(quote.total)}
                </p>
                <button type="button" className={styles.submit} onClick={onOpenForm}>Залишити заявку</button>
            </aside>
        </div>
    )
}
