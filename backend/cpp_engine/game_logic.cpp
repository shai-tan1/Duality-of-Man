#include <emscripten/bind.h>
#include <string>

// This struct holds the current state of a duel
struct MatchState {
    int player1Score;
    int player2Score;
    std::string gameStatus; // "WAITING", "IN_PROGRESS", "P1_WIN", "P2_WIN"
};

// This class manages the rules and mutations of the game state
class DuelEngine {
private:
    MatchState state;
    int scoreToWin;

public:
    // Constructor initializes a blank match state
    DuelEngine() {
        state.player1Score = 0;
        state.player2Score = 0;
        state.gameStatus = "IN_PROGRESS";
        scoreToWin = 10; // First to 10 points wins
    }

    // A generic action function that processes player inputs
    void processPlayerAction(int playerNumber, int scoreDelta) {
        if (state.gameStatus != "IN_PROGRESS") return;

        if (playerNumber == 1) {
            state.player1Score += scoreDelta;
        } else if (playerNumber == 2) {
            state.player2Score += scoreDelta;
        }

        // Check win conditions
        if (state.player1Score >= scoreToWin) {
            state.gameStatus = "P1_WIN";
        } else if (state.player2Score >= scoreToWin) {
            state.gameStatus = "P2_WIN";
        }
    }

    // Returns the current state back to Node.js
    MatchState getMatchState() const {
        return state;
    }
};

// Emscripten Binding block that links C++ structures to JavaScript objects
EMSCRIPTEN_BINDINGS(duel_module) {
    emscripten::value_object<MatchState>("MatchState")
        .field("player1Score", &MatchState::player1Score)
        .field("player2Score", &MatchState::player2Score)
        .field("gameStatus", &MatchState::gameStatus);

    emscripten::class_<DuelEngine>("DuelEngine")
        .constructor()
        .function("processPlayerAction", &DuelEngine::processPlayerAction)
        .function("getMatchState", &DuelEngine::getMatchState);
}