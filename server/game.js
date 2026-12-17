const DRAW_SECONDS = 90;
const TEXT_SECONDS = 60;
const LATE_SUBMIT_MARGIN_MS = 2000;
const MIN_PLAYERS = 3;
const MIN_TO_CONTINUE = 2;
const EMPTY_ROOM_MS = 60000;

function shuffle(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function actionForStep(step) {
  if (step === 0) return "write";
  return step % 2 === 1 ? "draw" : "guess";
}

// Donne le carnet sur lequel un joueur travaille à cette étape.
// À chaque étape, chacun passe au carnet suivant (après le dernier, on revient au 0).
// Ex. avec 3 joueurs, le joueur 2 travaille sur les carnets 2, puis 0, puis 1.
function bookForPlayer(playerIndex, step, playerCount) {
  return (playerIndex + step) % playerCount;
}

function placeholder(action) {
  return action === "draw" ? "" : "(pas de réponse)";
}

function generateCode(existingCodes) {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let code;
  do {
    code = "";
    for (let i = 0; i < 4; i++) {
      code += letters[Math.floor(Math.random() * letters.length)];
    }
  } while (existingCodes.has(code));
  return code;
}

module.exports = {
  DRAW_SECONDS,
  TEXT_SECONDS,
  LATE_SUBMIT_MARGIN_MS,
  MIN_PLAYERS,
  MIN_TO_CONTINUE,
  EMPTY_ROOM_MS,
  shuffle,
  actionForStep,
  bookForPlayer,
  placeholder,
  generateCode,
};
