import { WebSocketServer , WebSocket } from 'ws';

const wss = new WebSocketServer({ port: 8080 });

interface User {
    socket: WebSocket;
    room: string;
}
let allsockets: User[] = [];

wss.on('connection', (socket) => {
    
    console.log(`New client connected`);
    //@ts-ignore
    allsockets.push(socket);

    socket.on('message', (e) => {
       const parsedMessage = JSON.parse(e as unknown as string)
       if(parsedMessage.type === 'join'){
        allsockets.push({
            socket: socket,
            room: parsedMessage.payload.roomId
        })
       }
       if(parsedMessage.type === 'chat'){
        let currentUserRoom = null;
        for(let i = 0; i < allsockets.length; i++){
            //@ts-ignore
            if(allsockets[i].socket == socket){
                //@ts-ignore
                currentUserRoom = allsockets[i].room;
            }
        }

        for(let i = 0; i < allsockets.length; i++){
            //@ts-ignore
            if(allsockets[i].room == currentUserRoom){
                allsockets[i]?.socket.send(parsedMessage.payload.message)
            }
        }
       }
    })
})