import './App.css';
import { Container } from './components/layout/Container';
import { Header } from './components/layout/Header';
import { TopPage } from './components/layout/TopPage';

export const App = () => {
  return (
    <>
      <TopPage />
      <Container>
        <Header />
        <p>...</p>
      </Container>
    </>
  );
}

