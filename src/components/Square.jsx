function Square({ value, onSquareClick }) {

    return (
        <button className='square' data-value={value.trim()} onClick={onSquareClick}>
            {value}
        </button>
    )
}

export default Square;
