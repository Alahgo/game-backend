export interface Partida{
    id: string
    player1: string
    player2: string
    tablero: String[]
    turnodeX: boolean
    hayGanador: boolean
}

export type PartidaPayload = Omit<Partida, "id">;

