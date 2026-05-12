import { Home } from './pages/Home';
import { useState } from 'react';
import type { TaskStateModel } from './models/TaskStateModel';

// Importamos o nosso novo Provider
import { TaskContextProvider } from './contexts/TaskContext';

import './styles/theme.css';
import './styles/global.css';

const initialState: TaskStateModel = {
  // ... (mantenha o initialState aqui por enquanto)
};

export function App() {
  const [state, setState] = useState(initialState);

  // Abraçamos a Home com o Provider!
  return (
    <TaskContextProvider>
      <Home />
    </TaskContextProvider>
  );
}