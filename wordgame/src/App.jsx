import "./App.css";
import useWordle from "./hooks/useWordle";
import Header from "./components/Header";
import Board from "./components/Board";
import Result from "./components/Result";
import Keyboard from "./components/Keyboard";

function App() {
  const { answer, guesses, current, status, message, shake, keyStatus, press, restart } =
    useWordle();

  return (
    <div className="wd-app">
      <Header onNewGame={restart} message={message} />
      <Board guesses={guesses} current={current} status={status} shake={shake} />
      <Result
        status={status}
        tries={guesses.length}
        answer={answer}
        onPlayAgain={restart}
      />
      <Keyboard keyStatus={keyStatus} onKey={press} />
    </div>
  );
}

export default App;