import type { CarClass, CarClassId } from "../types";
import styles from './ChoiceCard.module.css'

interface CarClassPickerProps {
    carClasses: CarClass[]
    selectedId: CarClassId | null
    onSelect: (id: CarClassId) => void
}

export function CarClassPicker({
    carClasses,
    selectedId,
    onSelect,
}: CarClassPickerProps) {
    return (
        <section className={styles.section}>
            <h2>Клас авто</h2>
            <ul className={`${styles.choiceList} ${styles.carList}`}>
                {carClasses.map(carClass => {
                    const isSelected = carClass.id === selectedId

                    return (
                        <li key={carClass.id}>
                            <label
                                className={isSelected ? `${styles.choiceCard} ${styles.selected}` : styles.choiceCard}>
                                <input
                                    type="radio"
                                    name="carClass"
                                    value={carClass.id}
                                    checked={isSelected}
                                    onChange={() => onSelect(carClass.id)}
                                    onFocus={() => onSelect(carClass.id)} />
                                <span className={styles.choiceTitle}>{carClass.name}</span>
                                <span className={styles.choiceText}>{carClass.description}</span>
                            </label>
                        </li>
                    )
                })}
            </ul>
        </section>
    )
}