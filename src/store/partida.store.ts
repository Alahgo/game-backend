import { CreatePartida } from "../data/partida-init.data";
import type { Partida } from "../types";

interface PartidaState{
    partida: Partida
}
export class PartidaStore{
    private state: PartidaState = {
        partida: CreatePartida()
    };

    ponerFicha(position: number) {
        const partida = this.state.partida;
     
        if (partida.tablero[position] !== "" || partida.hayGanador) {
            return;
        }

        
        partida.tablero[position] = partida.turnodeX ? "X" : "O";

      
        if (this._comprobarGanador()) {
            partida.hayGanador = true;
        } else {
          
           partida.turnodeX = !partida.turnodeX;
        }
    }

    obtenerTurno(): boolean | undefined{
        const partida = this.state.partida;

        return partida.turnodeX;
    }

    resetPartida(tablero: String[]){

        const partida = this.state.partida;
        partida.tablero = tablero;
        partida.turnodeX = true;
        partida.hayGanador = false;

    }

    finalizarPartida() : boolean {
        const partida = this.state.partida;

        partida.hayGanador = true;
        return partida.hayGanador;
    }

    obtenerPartida(): Partida | undefined{
        return this.state.partida;
    }

    _playerOneExists(): boolean{
        const partida = this.state.partida;
        return partida.player1 !== "";
    }

    addPlayer(name: string){
        const partida = this.state.partida;
        
        if(this._playerOneExists() && partida.player1 !== name){
            partida.player2 = name;
        }else{
            partida.player1 = name;
        }

        console.log("Player1"+partida.player1);
        console.log("Player2"+partida.player2);
        

    }

    removePlayer(name: string){
        const partida = this.state.partida;
        
        if(partida.player1 === name){
            partida.player1 = "";

        }else if(partida.player2 === name){
            partida.player2 = "";
        }
    }

    canStart(): boolean{
        const partida = this.state.partida;
        return partida.player1 !== "" && partida.player2 !== "";
    }

    _comprobarGanador(): boolean {

    const partida = this.state.partida;
    const combinacionesGanadoras = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], 
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]           
    ];

    const tablero = partida.tablero;

    for (const combo of combinacionesGanadoras) {
        const [a, b, c] = combo as [number, number, number];
               
        if (
            tablero[a] !== "" &&
            tablero[a] === tablero[b] &&
            tablero[a] === tablero[c]
        ) {
            return true; 
        }
    }

    return false; // NADIE HA GANADO DE MOMENTO
}
}