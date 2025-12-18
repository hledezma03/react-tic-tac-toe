import { WINNER_COMBOS } from '../constantes.js'
import { TURNS } from '../constantes.js'

export const checkWinnerFrom = (boardToCheck) => {
    for (const combo of WINNER_COMBOS) {
      const [a, b, c] = combo
      if (
        boardToCheck[a] &&
        boardToCheck[a] === boardToCheck[b] &&
        boardToCheck[a] === boardToCheck[c]
      ) {
        return boardToCheck[a]
      }
    }
    return null
  }

export const checkEndGame = (newBoard) => {
    return newBoard.every((square) => square != null)
  }

export const updateBoardLogic = (index, board, turn, winner) => {
    //Evitar que se sobreescriba una jugada
    if (board[index] || winner) return {board, turn, winner}

    //Actualizar el tablero
    const newBoard = [...board]
    newBoard[index] = turn

    //Cambiar el turno
    const newTurn = turn == TURNS.X ? TURNS.O : TURNS.X

    //Revisar si hay un ganador
    const newWinner = checkWinnerFrom(newBoard)
    if (newWinner) {
        return { board: newBoard, turn: newTurn, winner: newWinner }
    }
    
    //Revisar si hay empate
    if (checkEndGame(newBoard)) {
      return { board: newBoard, turn: newTurn, winner: false }
    }

    // Si no hay ganador ni empate
    return { board: newBoard, turn: newTurn, winner: null }
  }