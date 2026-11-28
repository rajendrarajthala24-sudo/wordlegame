function Result({ status, tries, answer, onPlayAgain }) {
  if (status === "playing") return null;

  return (
    <div className="wd-result" role="status">
      <p>
        {status === "won"
          ? `You won in ${tries} ${tries === 1 ? "try" : "tries"}!`
          : `The answer was ${answer}.`}
      </p>
      <button className="wd-new" type="button" onClick={onPlayAgain}>
        Play again
      </button>
    </div>
  );
}

export default Result;
