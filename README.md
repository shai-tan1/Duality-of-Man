⚔️ The Duality of Man
The Duality of Man is a real-time, multi-game competitive platform designed for high-performance duels. It features a custom-built matchmaking system and a low-latency game engine powered by WebSockets and C++ WebAssembly.

🚀 Features
Multi-Game Support: Battle it out in Math Duels, Trivia, LeetCode-style coding challenges, and Sudoku.

Categorized Matchmaking: Intelligent queueing system that ensures players are matched only with opponents in the same game mode.

Real-Time Arena: Synchronized state updates between opponents using Socket.io.

High-Performance Backend: Core game logic powered by a C++ WebAssembly engine for maximum speed.

Secure Code Execution: Integrated sandboxed environment for real-time competitive programming (LeetCode-style).

🛠 Tech Stack
Frontend: Next.js (React), TypeScript, Socket.io-client, Monaco Editor (for the code IDE).

Backend: Node.js, Express, Socket.io.

Game Engine: C++ compiled to WebAssembly (Wasm).

Tooling: Docker (for isolated code execution sandboxing).

🏗 Project Structure
Plaintext
/
├── backend/
│   ├── cpp_engine/      # C++ source code for game logic
│   ├── wasm_build/      # Compiled WebAssembly modules
│   └── server.js        # Main Node.js socket server
├── frontend/
│   ├── app/             # Next.js app router & pages
│   └── components/      # React game components (Trivia, CodeBoard, etc.)
└── README.md
⚡ Getting Started
Prerequisites
Node.js (v18+)

Docker Desktop (for local code execution sandboxing)

Installation
Clone the repository.

Install dependencies:

Bash
cd frontend && npm install
cd ../backend && npm install
Start the Backend:

Bash
cd backend && node server.js
Start the Frontend:

Bash
cd frontend && npm run dev
🎮 How to Play
Open http://localhost:3000 in two separate browser windows.

Enter a unique username in each window.

Select your desired game mode from the dropdown.

Click Find Match to enter the queue.

Once a match is found, the game interface will load automatically.

Built with ❤️ for competitive gamers and coders.
