const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const loadWasmModule = require('./wasm_build/game.js');

const app = express();
app.use(cors());
const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: "http://localhost:3000", methods: ["GET", "POST"] }
});

// 1. Our new Categorized Queues!
let queues = {
    MATH: [],
    TRIVIA: [],
    LEETCODE: [],
    SUDOKU: []
};
let activeRooms = new Map();
let GameEngineModule;

loadWasmModule().then((instance) => {
    GameEngineModule = instance;
    console.log("🧠 C++ WebAssembly Engine loaded and ready!");
    
    server.listen(4000, () => {
        console.log('⚡ Real-time server listening on port 4000');
    });
});

io.on('connection', (socket) => {
    
    // 2. THIS IS THE FIX! We are now destructuring the object the frontend sends
    socket.on('join_queue', ({ username, gameMode }) => {
        const mode = queues[gameMode] ? gameMode : 'MATH'; 
        const queue = queues[mode];
        
        if (!queue.find(p => p.id === socket.id)) {
            queue.push({ id: socket.id, username });
            console.log(`${username} joined the ${mode} queue.`);
            checkAndCreateMatch(mode); 
        }
    });

    socket.on('player_action', ({ roomId, points }) => {
        const room = activeRooms.get(roomId);
        if (!room) return;

        const playerNumber = socket.id === room.player1.id ? 1 : 2;
        room.engine.processPlayerAction(playerNumber, points);

        const newState = room.engine.getMatchState();
        io.to(roomId).emit('state_update', newState);

        if (newState.gameStatus !== "IN_PROGRESS") {
            io.to(roomId).emit('game_over', newState);
            room.engine.delete(); 
            activeRooms.delete(roomId);
        }
    });

    socket.on('disconnect', () => {
        for (const mode in queues) {
            queues[mode] = queues[mode].filter(p => p.id !== socket.id);
        }
    });
});

function checkAndCreateMatch(gameMode) {
    const queue = queues[gameMode];
    
    if (queue.length >= 2) {
        const player1 = queue.shift();
        const player2 = queue.shift();
        const roomId = `room_${gameMode}_${player1.id}_${player2.id}`;
        
        io.sockets.sockets.get(player1.id)?.join(roomId);
        io.sockets.sockets.get(player2.id)?.join(roomId);
        
        const engine = new GameEngineModule.DuelEngine();
        activeRooms.set(roomId, { player1, player2, engine, gameMode });

        io.to(roomId).emit('match_found', { 
            roomId, 
            gameMode, 
            opponent1: player1.username, 
            opponent2: player2.username 
        });
        
        io.to(roomId).emit('state_update', engine.getMatchState());
    }
}