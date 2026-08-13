import Board from './components/Board.jsx';
import Menu from './components/Menu.jsx';
import {useState} from "react";

function App() {

  const [partida, setPartida] = useState(1);

  const [screen, setScreen] = useState("menu");

  function nuevaPartida() {
    setPartida(partida => partida + 1);
  }

  function reiniciarPartidas() {
    setPartida(1);
  }


  if (screen === "menu") {
    return (
      <Menu onStartGame={() => setScreen("game")} />
    );
  }else if (screen === "game") {
    return (
      <main className="game-app">
        <h1>Tic Tac Toe</h1>
        <h2> {partida}ª Partida </h2>
      
        <Board
          onNuevaPartida={nuevaPartida}
          onReiniciarPartida={reiniciarPartidas}
          onBackToMenu={() => setScreen("menu")}
        />
    
      </main>
    );
  }
}

export default App;
