import { Ticket } from '../types/ticket';
import { Vehicle } from '../types/vehicle';
import { Slot } from '../types/slot';
import { getFromStorage, saveToStorage } from '../utils/storageUtils';
import { getCurrentTime } from '../utils/timeUtils';
import { getAvailableSlots, updateSlot } from './slotService';

const TICKETS_KEY = 'parking_tickets';

export function getTickets(): Ticket[] {
  return getFromStorage(TICKETS_KEY, []);
}

export function getActiveTickets(): Ticket[] {
  const tickets = getTickets();
  return tickets.filter(ticket => ticket.isActive);
}

export function getClosedTickets(): Ticket[] {
  const tickets = getTickets();
  return tickets.filter(ticket => !ticket.isActive);
}

export function createTicket(vehicle: Vehicle, slot: Slot): Ticket | null {
  const availableSlots = getAvailableSlots();
  const slotExists = availableSlots.some(s => s.id === slot.id);

  if (!slotExists) {
    return null;
  }

  const ticket: Ticket = {
    id: `ticket_${Date.now()}`,
    vehicleId: vehicle.id,
    slotId: slot.id,
    entryTime: getCurrentTime(),
    isActive: true
  };

  const tickets = getTickets();
  tickets.push(ticket);
  saveToStorage(TICKETS_KEY, tickets);

  updateSlot(slot.id, { isAvailable: false });

  return ticket;
}

export function closeTicket(ticketId: string): Ticket | null {
  const tickets = getTickets();
  const ticketIndex = tickets.findIndex(t => t.id === ticketId);

  if (ticketIndex === -1) {
    return null;
  }

  const ticket = tickets[ticketIndex];
  ticket.isActive = false;
  ticket.exitTime = getCurrentTime();

  updateSlot(ticket.slotId, { isAvailable: true });

  tickets[ticketIndex] = ticket;
  saveToStorage(TICKETS_KEY, tickets);

  return ticket;
}

export function getTicketById(ticketId: string): Ticket | undefined {
  const tickets = getTickets();
  return tickets.find(t => t.id === ticketId);
}

export function getTicketsByVehicleId(vehicleId: string): Ticket[] {
  const tickets = getTickets();
  return tickets.filter(t => t.vehicleId === vehicleId);
}
