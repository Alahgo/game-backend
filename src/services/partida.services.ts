import { PartidaStore } from "../store/partida.store";
import type { PartidaPayload, Partida } from "../types";

class PartidaService{

  private readonly partidaStore = new PartidaStore();

    ponerFicha(position: number){
        this.partidaStore.ponerFicha(position);
    }

    obtenerTurno(): boolean | undefined{
        return this.partidaStore.obtenerTurno();
    }

    resetPartida(tablero: String[]){
        this.partidaStore.resetPartida(tablero);
    }

    finalizarPartida() : boolean {
        return this.partidaStore.finalizarPartida();
    }

    obtenerPartida(): Partida | undefined{
        return this.partidaStore.obtenerPartida();
    }

    addPlayer(name: string){
        this.partidaStore.addPlayer(name);
    }

    canStart(): boolean{
        return this.partidaStore.canStart();
    }
    removePlayer(name: string){
        this.partidaStore.removePlayer(name);
    }

    
}
export const partidaService = new PartidaService();