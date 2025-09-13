import './App.css';
import { Container } from './components/layout/Container';
import { Header } from './components/layout/Header';
import { Top } from './components/layout/TopPage';

export const App = () => {
  return (
      <Container>
        <Top />
        <Header />
        <p>HELLO WORLD!</p>
      </Container>
  );
}

