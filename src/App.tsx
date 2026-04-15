import { BrowserRouter } from 'react-router-dom';
import Navigation from './components/Navigation/Navigation';
import AppRoutes from './routes/AppRoutes';
import styles from './App.module.css';

function App(): JSX.Element {
  return (
    <BrowserRouter>
      <div className={styles.app}>
        <Navigation />
        <main className={styles.main}>
          <AppRoutes />
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
