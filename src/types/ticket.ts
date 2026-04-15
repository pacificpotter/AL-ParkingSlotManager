export interface Ticket {
  id: string;
  vehicleId: string;
  slotId: string;
  entryTime: string;
  exitTime?: string;
  isActive: boolean;
}
