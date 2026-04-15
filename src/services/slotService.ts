import { Slot } from '../types/slot';
import { getFromStorage, saveToStorage } from '../utils/storageUtils';

const SLOTS_KEY = 'parking_slots';

function generateDefaultSlots(): Slot[] {
  return Array.from({ length: 10 }, (_, i) => ({
    id: `slot_${i + 1}`,
    number: String(i + 1).padStart(3, '0'),
    isAvailable: true
  }));
}

export function getSlots(): Slot[] {
  return getFromStorage(SLOTS_KEY, generateDefaultSlots());
}

export function updateSlot(slotId: string, updates: Partial<Slot>): Slot[] {
  const slots = getSlots();
  const updatedSlots = slots.map(slot =>
    slot.id === slotId ? { ...slot, ...updates } : slot
  );
  saveToStorage(SLOTS_KEY, updatedSlots);
  return updatedSlots;
}

export function getSlotById(slotId: string): Slot | undefined {
  const slots = getSlots();
  return slots.find(slot => slot.id === slotId);
}

export function getAvailableSlots(): Slot[] {
  const slots = getSlots();
  return slots.filter(slot => slot.isAvailable);
}
