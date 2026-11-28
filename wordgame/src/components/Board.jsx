import { MAX_TRIES, WORD_LEN } from "../constants";
import Row from "./row";

function Board({ guesses, current, status, shake }) {
  const rows = Array.from({ length: MAX_TRIES }, (_, r) => {
    if (r < guesses.length) {
      return guesses[r].word.split("").map((ch, i) => ({
        ch,
        state: guesses[r].score[i],
        reveal: true,
        delay: i * 120,
      }));
    }
    if (r === guesses.length && status === "playing") {
      return Array.from({ length: WORD_LEN }, (_, i) => ({
        ch: current[i] || "",
        state: current[i] ? "typing" : "empty",
        reveal: false,
        shake,
      }));
    }
    return Array.from({ length: WORD_LEN }, () => ({ ch: "", state: "empty" }));
  });

  return (
    <div className="wd-board" role="grid" aria-label="Game board">
      {rows.map((row, r) => (
        <Row key={r} tiles={row} />
      ))}
    </div>
  );
}

export default Board;