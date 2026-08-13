function Menu({ onStartGame }) {
    return (
        <main className="menu">
            <h1>Tic Tac Toe</h1>

            <p>Elige un modo de juego</p>

            <button className="game-button menu-button" onClick={onStartGame}>
                3 en raya
            </button>
        </main>
    );
}

export default Menu;
