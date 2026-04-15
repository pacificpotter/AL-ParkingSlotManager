import { Link } from 'react-router-dom';
import styles from './Navigation.module.css';

export default function Navigation(): JSX.Element {
  return (
    <nav className={styles.nav}>
      <div className={styles.container}>
        <div className={styles.brand}>🅿️ Parking Slot Manager</div>
        <ul className={styles.links}>
          <li><Link to="/slots">Slots</Link></li>
          <li><Link to="/tickets/new">Park Vehicle</Link></li>
          <li><Link to="/tickets">Tickets</Link></li>
        </ul>
      </div>
    </nav>
  );
}
