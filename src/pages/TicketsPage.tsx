import { useState, useEffect } from 'react';
import { getTickets } from '../services/ticketService';
import { Ticket } from '../types/ticket';
import TicketList from '../components/TicketList/TicketList';

export default function TicketsPage(): JSX.Element {
  const [tickets, setTickets] = useState<Ticket[]>([]);

  useEffect(() => {
    setTickets(getTickets());
  }, []);

  const handleTicketUpdate = (): void => {
    setTickets(getTickets());
  };

  return (
    <div>
      <h1>Parking Tickets</h1>
      <TicketList tickets={tickets} onTicketUpdate={handleTicketUpdate} />
    </div>
  );
}
