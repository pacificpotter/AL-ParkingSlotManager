import { Slot } from '../../types/slot';
import styles from './SlotList.module.css';

interface SlotListProps {
  slots: Slot[];
}

export default function SlotList({ slots }: SlotListProps): JSX.Element {
  const availableCount = slots.filter(s => s.isAvailable).length;
  const occupiedCount = slots.length - availableCount;

  return (
    <div className={styles.container}>
      <div className={styles.stats}>
        <div className={styles.stat}>
          <strong>Total Slots:</strong> {slots.length}
        </div>
        <div className={styles.stat}>
          <strong>Available:</strong> <span className={styles.available}>{availableCount}</span>
        </div>
        <div className={styles.stat}>
          <strong>Occupied:</strong> <span className={styles.occupied}>{occupiedCount}</span>
        </div>
      </div>

      <div className={styles.slotsGrid}>
        {slots.map(slot => (
          <div
            key={slot.id}
            className={`${styles.slot} ${slot.isAvailable ? styles.available : styles.occupied}`}
          >
            <div className={styles.slotNumber}>{slot.number}</div>
            <div className={styles.slotStatus}>
              {slot.isAvailable ? 'Available' : 'Occupied'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
