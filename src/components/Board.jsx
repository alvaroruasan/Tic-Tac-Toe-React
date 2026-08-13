import Square from "./Square";
import {useState} from "react";

// Creamos un array con cada una de las posibles victorias del juego (filas, columnas y diagonales)
const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Creamos una función para comprobar si hay un ganador
function checkWinner(squares) {
    // Recorremos el array de posibles victorias y comprobamos si hay alguna que se cumpla
    for(const [a, b, c] of lines){
        if(squares[a] !== " " && squares[a] === squares[b] && squares[a] === squares[c]){
            return squares[a];
        }
    }
    return null;        
}



function Board({onNuevaPartida, onReiniciarPartida, onBackToMenu}) {
    // Creamos un estado para almacenar los valores de los cuadrados del tablero
    const [squares, setSquares] = useState(Array(9).fill(" "))

    // Vamos a crear un segundo estado para almacenar el turno del jugador (X o O)
    const [isNextX, setNextX] = useState(true);

    // Creamos un estado para almacenar las victorias de cada uno
    const [scoreX, setScoreX] = useState(0);
    const [scoreO, setScoreO] = useState(0);
    
    const [startinPlayer, setStartingPlayer] = useState("X");

    const winner = checkWinner(squares);

    // En vez de guardar nada y poner el ganador cuando se haga click
    // vamos a usar un useEffect para que se ejecute cada vez que cambie el estado de squares
    // El [winner] es para determinar cuando hacer el cambio

    /*useEffect(() => {
        if(winner === "X"){
            setScoreX(scoreX + 1);
        } else if(winner === "O"){
            setScoreO(scoreO + 1);
        }
    }, [winner]);*/

    const isDraw = (squares) => {
        // Comprobamos si todos los cuadrados están llenos y no hay un ganador
        return squares.every(square => square !== " ");
    }

    function handleClick(index){
    
        if(winner || squares[index] !== " " || isDraw(squares)){
            return;
        }

        // Creamos una copia del array de squares para no mutar el estado directamente (PRACTICA RECOMENDADA)
        const nextSquares = [...squares];
        // Modificamos la copia en el cuadrado en el que se hizo click
        if(isNextX){
            nextSquares[index] = "X";
        } else {
            nextSquares[index] = "O";
        }

        const nextWinner = checkWinner(nextSquares);
        const nextDraw = !nextWinner && isDraw(nextSquares);

        if(nextWinner === "X"){
            setScoreX(scoreX => scoreX + 1);
            setStartingPlayer("O");
        } else if(nextWinner === "O"){
            setScoreO(scoreO + 1);
            setStartingPlayer("X");
        }

        if(nextDraw){
            setStartingPlayer(isNextX ? "X" : "O");
        }

        // Renderizamos el tablero con la copia modificada
        setSquares(nextSquares);

        // Cambiamos el turno del jugador
        setNextX(!isNextX);

    }

    return(
        <section className="game-panel">
            <div className="score">
                <div className="scoreX">Jugador X: {scoreX}</div>
                <div className="scoreO">Jugador O: {scoreO}</div>
            </div>

            <div className="Board">
                {squares.map((square, index) => (
                    <Square
                        key={index}
                        value={square}
                        onSquareClick={() => handleClick(index)}
                    />
                ))}
            </div>

            <div className="reset">
                <button className="game-button" onClick={() => { setSquares(Array(9).fill(" ")); setNextX(startinPlayer === "X") ; 
                    onNuevaPartida() }}>
                    Reiniciar tablero
                </button>
            </div>

            <div className="reset">
                <button className="game-button" onClick={() => { setSquares(Array(9).fill(" ")); setNextX(startinPlayer === "X"); 
                    setScoreX(0); setScoreO(0); onReiniciarPartida() }}>
                    Reiniciar partida
                </button>
            </div>

            <div className="winner">
                {winner ? `Ganador: ${winner}` : isDraw(squares) ? "¡Es un empate!" : 'Turno del jugador: ' + (isNextX ? "X" : "O")}
            </div>

            <button className="game-button back-button" onClick={() => {onBackToMenu();}}>
                Volver al menú
            </button>


        </section>
    )
}

export default Board;
               
