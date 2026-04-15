import { useNavigate } from 'react-router-dom';
import TicketForm from '../components/TicketForm/TicketForm';

export default function ParkVehiclePage(): JSX.Element {
  const navigate = useNavigate();

  const handleSuccess = (): void => {
    navigate('/tickets');
  };

  return (
    <div>
      <h1>Park a Vehicle</h1>
      <TicketForm onSuccess={handleSuccess} />
    </div>
  );
}
