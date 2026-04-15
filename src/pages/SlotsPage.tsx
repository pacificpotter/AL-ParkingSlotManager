import { useState, useEffect } from 'react';
import { getSlots } from '../services/slotService';
import { Slot } from '../types/slot';
import SlotList from '../components/SlotList/SlotList';

export default function SlotsPage(): JSX.Element {
  const [slots, setSlots] = useState<Slot[]>([]);

  useEffect(() => {
    setSlots(getSlots());
  }, []);

  return (
    <div>
      <h1>Parking Slots</h1>
      <SlotList slots={slots} />
    </div>
  );
}
