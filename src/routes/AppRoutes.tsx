import { Routes, Route, Navigate } from 'react-router-dom';
import SlotsPage from '../pages/SlotsPage';
import ParkVehiclePage from '../pages/ParkVehiclePage';
import TicketsPage from '../pages/TicketsPage';

export default function AppRoutes(): JSX.Element {
  return (
    <Routes>
      <Route path="/slots" element={<SlotsPage />} />
      <Route path="/tickets/new" element={<ParkVehiclePage />} />
      <Route path="/tickets" element={<TicketsPage />} />
      <Route path="/" element={<Navigate to="/slots" replace />} />
    </Routes>
  );
}
