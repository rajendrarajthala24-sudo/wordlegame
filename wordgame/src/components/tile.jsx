function Tile({ letter, state, reveal, delay, shake }) {
  const classes = [
    "wd-tile",
    state,
    reveal ? "flip" : "",
    shake ? "shake" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      role="gridcell"
      className={classes}
      style={reveal ? { animationDelay: `${delay}ms` } : undefined}
    >
      {letter}
    </div>
  );
}

export default Tile;