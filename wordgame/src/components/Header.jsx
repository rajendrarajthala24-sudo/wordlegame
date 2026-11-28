function Header({ onNewGame, message }) {
  return (
    <>
      <header className="wd-header">
        <h1>Wordle</h1>
        <button className="wd-new" type="button" onClick={onNewGame}>
          New game
        </button>
      </header>
      <div className="wd-toast" role="status" aria-live="polite">
        {message}
      </div>
    </>
  );
}

export default Header;
