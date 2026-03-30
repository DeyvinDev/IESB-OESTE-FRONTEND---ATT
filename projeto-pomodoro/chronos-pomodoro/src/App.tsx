// Importações de estilo (sempre no topo)
import './styles/theme.css';
import './styles/global.css';

// Componentes e libs
import { Heading } from './components/Heading';
import { Timer } from 'lucide-react';

export function App() {
  return (
    <Heading>
      Histórico
      <button>
        <Timer />
      </button>
    </Heading>
  );
}