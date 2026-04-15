import { useState } from 'react';
import { getSlotById } from '../../services/slotService';
import { closeTicket } from '../../services/ticketService';
import { Ticket } from '../../types/ticket';
import { formatTime, calculateDuration } from '../../utils/timeUtils';
import styles from './TicketList.module.css';

interface TicketListProps {
  tickets: Ticket[];
  onTicketUpdate: () => void;
}

export default function TicketList({ tickets, onTicketUpdate }: TicketListProps): JSX.Element {
  const [error, setError] = useState('');

  const activeTickets = tickets.filter(t => t.isActive);
  const closedTickets = tickets.filter(t => !t.isActive);

  const handleExitVehicle = (ticketId: string): void => {
    setError('');
    const ticket = closeTicket(ticketId);

    if (!ticket) {
      setError('Failed to close ticket');
      return;
    }

    onTicketUpdate();
  };

  const renderTicketTable = (ticketList: Ticket[], showExitButton: boolean): JSX.Element => {
    if (ticketList.length === 0) {
      return <p className={styles.noTickets}>No tickets to display</p>;
    }

    return (
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Ticket ID</th>
            <th>Vehicle ID</th>
            <th>Slot</th>
            <th>Entry Time</th>
            {showExitButton && <th>Duration</th>}
            {!showExitButton && <th>Exit Time</th>}
            {!showExitButton && <th>Total Duration</th>}
            {showExitButton && <th>Action</th>}
          </tr>
        </thead>
        <tbody>
          {ticketList.map(ticket => {
            const slot = getSlotById(ticket.slotId);
            return (
              <tr key={ticket.id}>
                <td><code>{ticket.id.substring(0, 12)}...</code></td>
                <td><code>{ticket.vehicleId.substring(0, 12)}...</code></td>
                <td>{slot ? slot.number : 'Unknown'}</td>
                <td>{formatTime(ticket.entryTime)}</td>
                {showExitButton && (
                  <>
                    <td>
                      {(() => {
                        const entryTime = new Date(ticket.entryTime);
                        const now = new Date();
                        const durationMs = now.getTime() - entryTime.getTime();
                        const durationMinutes = Math.floor(durationMs / 60000);
                        return `${durationMinutes} min`;
                      })()}
                    </td>
                    <td>
                      <button
                        onClick={() => handleExitVehicle(ticket.id)}
                        className={styles.exitButton}
                      >
                        Vehicle Exit
                      </button>
                    </td>
                  </>
                )}
                {!showExitButton && (
                  <>
                    <td>{ticket.exitTime ? formatTime(ticket.exitTime) : '-'}</td>
                    <td>
                      {ticket.exitTime ? calculateDuration(ticket.entryTime, ticket.exitTime) : '-'}
                    </td>
                  </>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    );
  };

  return (
    <div className={styles.container}>
      {error && <div className={styles.error}>{error}</div>}

      <div className={styles.section}>
        <h2>Active Tickets ({activeTickets.length})</h2>
        {renderTicketTable(activeTickets, true)}
      </div>

      <div className={styles.section}>
        <h2>Closed Tickets ({closedTickets.length})</h2>
        {renderTicketTable(closedTickets, false)}
      </div>
    </div>
  );
}
