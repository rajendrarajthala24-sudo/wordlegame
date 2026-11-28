import Tile from "./tile";

function Row({ tiles }) {
  return (
    <div className="wd-row" role="row">
      {tiles.map((t, i) => (
        <Tile
          key={i}
          letter={t.ch}
          state={t.state}
          reveal={t.reveal}
          delay={t.delay}
          shake={t.shake}
        />
      ))}
    </div>
  );
}

export default Row;