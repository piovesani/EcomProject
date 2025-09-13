import './App.css';
import { Container } from './components/layout/Container';
import { Top } from './components/layout/TopPage';

export const App = () => {
  return (
      <Container>
        <Top />
        <p>HELLO WORLD!</p>
      </Container>
  );
}

