import { useState } from 'react'
import './board.css'


function Square({value, onSquareClick}) { //componente quadrado que recebe o valor e a função de clique como props

    return (
        <button className="square" onClick={onSquareClick}>{value}</button> //retorna o botão com o valor atual (X, O ou null)
    );
}

function Board({xIsNext, squares, onPlay}) { //componente tabuleiro que recebe o estado do jogo e a função de jogada como props
    function handleClick(i) { //função para lidar com o clique no quadrado
        if (squares[i] || calculateWinner(squares)) { //verifica se o quadrado já está preenchido ou se já há um vencedor
            return; //se o quadrado já estiver preenchido, não faz nada
        }
        const nextSquares = squares.slice(); //cria uma cópia do array squares
            if (xIsNext) { //verifica de quem é a vez
                nextSquares[i] = 'X'; //se for a vez do X, preenche o quadrado com X
            } else {
                nextSquares[i] = 'O';
            }  
        onPlay(nextSquares); //chama a função de jogada com o novo estado do jogo
    }
    const winner = calculateWinner(squares); //verifica se há um vencedor
    let status;
    if (winner) {
        status = 'Vencedor: ' + winner; //se houver um vencedor, mostra o vencedor
    } else {
        status = 'Próximo jogador: ' + (xIsNext ? 'X' : 'O'); //se não houver vencedor, mostra de quem é a vez
    }

    return (
        <>
        <h1>Jogo da Velha</h1>
        <hr></hr>
        <div className="status">{status}</div> {/*mostra o status do jogo*/}
        <div className="board-row">
            <Square value={squares[0]} onSquareClick={() => handleClick(0)}/> {/*cada quadrado recebe o valor correspondente do array squares*/}
            <Square value={squares[1]} onSquareClick={() => handleClick(1)}/>
            <Square value={squares[2]} onSquareClick={() => handleClick(2)}/>
        </div>
        <div className="board-row">
            <Square value={squares[3]} onSquareClick={() => handleClick(3)}/>
            <Square value={squares[4]} onSquareClick={() => handleClick(4)}/>
            <Square value={squares[5]} onSquareClick={() => handleClick(5)}/>
        </div>
        <div className="board-row">
            <Square value={squares[6]} onSquareClick={() => handleClick(6)}/>
            <Square value={squares[7]} onSquareClick={() => handleClick(7)}/>
            <Square value={squares[8]} onSquareClick={() => handleClick(8)}/>
        </div> 
        </>
    )
}

export default function Game() {
    const [history, setHistory] = useState([Array(9).fill(null)]); //use state para lembrar o histórico de jogadas
    const [currentMove, setCurrentMove] = useState(0); //use state para lembrar a jogada atual
    const currentSquares = history[currentMove]; //pega o último estado do jogo
    const xIsNext = currentMove % 2 === 0; //use state para lembrar de quem é a vez

    function handlePlay(nextSquares) { //função para lidar com a jogada
        const nextHistory = [...history.slice(0, currentMove + 1), nextSquares]; //cria um novo array de histórico com a jogada atual
        setHistory(nextHistory); //atualiza o histórico
        setCurrentMove(nextHistory.length - 1); //atualiza a jogada atual
    }
    function jumpTo(nextMove) { //função para voltar a uma jogada anterior
        setCurrentMove(nextMove); //atualiza a jogada atual
    }

    const moves = history.map((squares, move) => { //cria uma lista de botões para voltar a uma jogada anterior
        let description;
        if (move > 0) {
            description = 'Voltar para a jogada #' + move; //se for a primeira jogada, mostra "Voltar para o início do jogo"
        } else {
            description = 'Voltar para o início do jogo';
        }
        return (
            <li key={move}>
                <button className="history-button" onClick={() => jumpTo(move)}>{description}</button>
            </li>
        );
    });

    return (
        <div className="game">
            <div className="game-board">
                <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay}/>
            </div>
            <div className="game-info">
                <ol>{moves}</ol>
            </div>
        </div>
    );
}

function calculateWinner(squares) { //função para calcular o vencedor
    const lines = [ //todas as combinações possíveis de vitória
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];
    for (let i = 0; i < lines.length; i++) {
        const [a, b, c] = lines[i];
        if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
            return squares[a]; //retorna X ou O se houver um vencedor
        }  
    }
    return null; //retorna null se não houver vencedor
}
