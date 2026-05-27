import type { Partida } from "../types"


export const CreatePartida = (): Partida => {
    return {
        id: "1",
        player1: "",
        player2: "",
        tablero: Array(9).fill(""),
        turnodeX: true,
        hayGanador: false
    }
}