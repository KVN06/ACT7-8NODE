import './App.css';
import Usuarios from './Usuarios';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Actividad Express + React</h1>
        <p>Proyecto de conexión entre frontend React y backend Express</p>
      </header>
      <main>
        <Usuarios />
      </main>
    </div>
  );
}

export default App;
