import { useState } from 'react';
import { getSlots, getAvailableSlots } from '../../services/slotService';
import { createTicket } from '../../services/ticketService';
import { Vehicle } from '../../types/vehicle';
import styles from './TicketForm.module.css';

interface TicketFormProps {
  onSuccess: () => void;
}

export default function TicketForm({ onSuccess }: TicketFormProps): JSX.Element {
  const [licensePlate, setLicensePlate] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [selectedSlotId, setSelectedSlotId] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const availableSlots = getAvailableSlots();
  const allSlots = getSlots();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    if (!licensePlate.trim() || !ownerName.trim()) {
      setError('Please enter both license plate and owner name');
      return;
    }

    if (!selectedSlotId) {
      setError('Please select a parking slot');
      return;
    }

    if (availableSlots.length === 0) {
      setError('No available slots at the moment');
      return;
    }

    const selectedSlot = allSlots.find(s => s.id === selectedSlotId);
    if (!selectedSlot || !selectedSlot.isAvailable) {
      setError('Selected slot is not available');
      return;
    }

    const vehicle: Vehicle = {
      id: `vehicle_${Date.now()}`,
      licensePlate: licensePlate.trim(),
      ownerName: ownerName.trim()
    };

    const ticket = createTicket(vehicle, selectedSlot);

    if (!ticket) {
      setError('Failed to create ticket. Slot may no longer be available.');
      return;
    }

    setSuccessMessage(`Ticket created successfully! Ticket ID: ${ticket.id}`);
    setLicensePlate('');
    setOwnerName('');
    setSelectedSlotId('');

    setTimeout(() => {
      onSuccess();
    }, 2000);
  };

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label htmlFor="licensePlate">License Plate:</label>
          <input
            id="licensePlate"
            type="text"
            value={licensePlate}
            onChange={(e) => setLicensePlate(e.target.value)}
            placeholder="e.g., ABC-1234"
            className={styles.input}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="ownerName">Owner Name:</label>
          <input
            id="ownerName"
            type="text"
            value={ownerName}
            onChange={(e) => setOwnerName(e.target.value)}
            placeholder="e.g., John Doe"
            className={styles.input}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="slotSelect">Select Parking Slot:</label>
          {availableSlots.length > 0 ? (
            <select
              id="slotSelect"
              value={selectedSlotId}
              onChange={(e) => setSelectedSlotId(e.target.value)}
              className={styles.select}
            >
              <option value="">-- Choose a slot --</option>
              {availableSlots.map(slot => (
                <option key={slot.id} value={slot.id}>
                  Slot {slot.number}
                </option>
              ))}
            </select>
          ) : (
            <div className={styles.noSlots}>
              No available slots at the moment
            </div>
          )}
        </div>

        {error && <div className={styles.error}>{error}</div>}
        {successMessage && <div className={styles.success}>{successMessage}</div>}

        <button
          type="submit"
          className={styles.button}
          disabled={availableSlots.length === 0}
        >
          Park Vehicle
        </button>
      </form>
    </div>
  );
}
