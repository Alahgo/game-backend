import { Server } from "socket.io";
import { Server as Engine } from "@socket.io/bun-engine";
import { SERVER_CONFIG } from "./config/server_config";
import type {  Partida, PartidaPayload } from "./types";
import { partidaService } from "./services/partida.services";

const partidaAdPayload = (partida: Partida) => {
    return {
        id: partida.id,
        player1: partida.player1,
        player2: partida.player2,
        tablero: partida.tablero,
        turnodeX: partida.turnodeX,
        hayGanador: partida.hayGanador
        
    };
}

export const CreareServer = () =>{
    const io = new  Server();

    const engine = new Engine({
        path: SERVER_CONFIG.path,
        cors: {origin: true, credentials: true},
    });

    io.bind(engine);

    io.on("connection", (socket) => {
        console.log(`Cliente conectado (socket.id): ${socket.id}`);

        setTimeout(() => {
            const partida = partidaService.obtenerPartida();
            socket.emit("GET_PARTIDA", partidaAdPayload(partida ?? {} as Partida));
        }, 100);

        socket.on("PONER_FICHA", (position: number) => {
           socket.on("PONER_FICHA", (position: number) => {
            
            partidaService.ponerFicha(position);
            
         
            const partida = partidaService.obtenerPartida();
            
           
            io.emit("GET_PARTIDA", partidaAdPayload(partida ?? {} as Partida));
            
            console.log(`Ficha puesta en la posición ${position}. Emitiendo nuevo estado del tablero.`);
            
            });
        });

        socket.on("REINICIAR_PARTIDA", () => {
            partidaService.resetPartida(["", "", "", "", "", "", "", "", ""]);
            const partida = partidaService.obtenerPartida();
            io.emit("GET_PARTIDA", partidaAdPayload(partida ?? {} as Partida));
        });
       socket.on("ADD_PLAYER", (name: string) => {

            partidaService.addPlayer(name);
            

            const partida = partidaService.obtenerPartida();
            

            io.emit("GET_PARTIDA", partidaAdPayload(partida ?? {} as Partida));
            
            console.log(`Jugador añadido: ${name}. Enviando partida actualizada.`);
    });
        
      
        socket.on("CAN_START", () => {
            const listo = partidaService.canStart();
            io.emit("JUGADORES_LISTOS", listo); 

        });
        socket.on("REMOVE_PLAYER", (name: string) => {
            partidaService.removePlayer(name);
            
            

            const partida = partidaService.obtenerPartida();
            

            io.emit("GET_PARTIDA", partidaAdPayload(partida ?? {} as Partida));
            
            console.log(`Jugador eliminado: ${name}. Enviando partida actualizada.`);
        });

    });
    io.on("disconnect", (socket) => {
            console.log(`Cliente desconectado: ${socket.id}`);
        });
    const { fetch: engineFetch, websocket } = engine.handler();

    const server = Bun.serve({
        port: SERVER_CONFIG.port,
        idleTimeout: SERVER_CONFIG.idleTimeout,
        websocket,

        fetch(req: Request, server: Parameters<typeof engineFetch>[1]){
            const url = new URL(req.url);

            if(url.pathname.startsWith(SERVER_CONFIG.path as string)){
                return engineFetch(req, server);
            }

          return new Response(Bun.file("./public/index.html"),{
            headers: {"Content-Type": "text/html; charset=utf-8"}
          });
        } 
    });
      return server;
}