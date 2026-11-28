import { useCallback, useEffect, useState } from "react";
import { MAX_TRIES, WORD_LEN } from "../constants";
import { pickWord } from "../data/words";

function pickAnswer() {
  return pickWord().toUpperCase();
}

function scoreGuess(answer, guess) {
  const letters = answer.split("");
  const result = Array(WORD_LEN).fill("absent");

  for (let i = 0; i < WORD_LEN; i += 1) {
    if (guess[i] === answer[i]) {
      result[i] = "correct";
      letters[i] = null;
    }
  }

  for (let i = 0; i < WORD_LEN; i += 1) {
    if (result[i] === "correct") continue;
    const letterIndex = letters.indexOf(guess[i]);
    if (letterIndex !== -1) {
      result[i] = "present";
      letters[letterIndex] = null;
    }
  }

  return result;
}

export default function useWordle() {
  const [answer, setAnswer] = useState(pickAnswer);
  const [guesses, setGuesses] = useState([]);
  const [current, setCurrent] = useState("");
  const [status, setStatus] = useState("playing");
  const [message, setMessage] = useState("");
  const [shake, setShake] = useState(false);
  const [keyStatus, setKeyStatus] = useState({});

  const shakeRow = useCallback((text) => {
    setMessage(text);
    setShake(true);
    window.setTimeout(() => setShake(false), 400);
  }, []);

  const press = useCallback((key) => {
    if (status !== "playing") return;

    if (key === "Back") {
      setCurrent((value) => value.slice(0, -1));
      setMessage("");
      return;
    }

    if (key === "Enter") {
      if (current.length !== WORD_LEN) {
        shakeRow("Not enough letters");
        return;
      }

      const guess = current.toLowerCase();
      const score = scoreGuess(answer, guess.toUpperCase());
      const nextGuesses = [...guesses, { word: guess, score }];
      setGuesses(nextGuesses);
      setCurrent("");
      setMessage("");

      setKeyStatus((oldStatus) => {
        const nextStatus = { ...oldStatus };
        score.forEach((state, index) => {
          const letter = guess[index].toUpperCase();
          const rank = { absent: 1, present: 2, correct: 3 };
          if (!nextStatus[letter] || rank[state] > rank[nextStatus[letter]]) {
            nextStatus[letter] = state;
          }
        });
        return nextStatus;
      });

      if (guess.toUpperCase() === answer) {
        setStatus("won");
      } else if (nextGuesses.length >= MAX_TRIES) {
        setStatus("lost");
      }
      return;
    }

    if (/^[a-zA-Z]$/.test(key) && current.length < WORD_LEN) {
      setCurrent((value) => value + key.toUpperCase());
      setMessage("");
    }
  }, [answer, current, guesses, shakeRow, status]);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key === "Enter") {
        press("Enter");
      } else if (event.key === "Backspace") {
        press("Back");
      } else if (/^[a-zA-Z]$/.test(event.key)) {
        press(event.key);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [press]);

  function restart() {
    setAnswer(pickAnswer());
    setGuesses([]);
    setCurrent("");
    setStatus("playing");
    setMessage("");
    setShake(false);
    setKeyStatus({});
  }

  return {
    answer,
    guesses,
    current,
    status,
    message,
    shake,
    keyStatus,
    press,
    restart,
  };
}
