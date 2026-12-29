import type { Service } from '../types'
import { formatPrice } from '../utils/formatPrice'
import styles from './ChoiceCard.module.css'

interface ServicePickerProps {
    title: string
    services: Service[]
    selectedIds: string[]
    onToggle: (id: string) => void
}

export function ServicePicker({
    title,
    services,
    selectedIds,
    onToggle,
}: ServicePickerProps) {
    return (
        <section className={styles.section}>
            <h2>{title}</h2>
            <ul className={`${styles.choiceList} ${styles.serviceList}`}>
                {services.map(service => {
                    const isSelected = selectedIds.includes(service.id)

                    return (
                        <li key={service.id}>
                            <label className={isSelected ? `${styles.choiceCard} ${styles.selected}` : styles.choiceCard}
                            >
                                <input
                                    type="checkbox"
                                    name="service"
                                    value={service.id}
                                    checked={isSelected}
                                    onChange={() => onToggle(service.id)}
                                />
                                <span className={styles.choiceTitle}>{service.name}</span>
                                <span className={styles.choicePrice}>{formatPrice(service.price)}</span>
                                <span className={styles.choiceText}>{service.description}</span>
                            </label>
                        </li>
                    )
                })}
            </ul>
        </section>
    )
}