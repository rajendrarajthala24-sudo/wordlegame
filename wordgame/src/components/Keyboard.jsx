import { KEY_ROWS } from "../constants";

function Keyboard({ keyStatus, onKey }) {
  return (
    <div className="wd-keyboard">
      {KEY_ROWS.map((row, r) => (
        <div className="wd-keyrow" key={r}>
          {row.map((k) => (
            <button
              key={k}
              className={`wd-key ${keyStatus[k] || ""} ${k.length > 1 ? "wide" : ""}`}
              onClick={() => onKey(k)}
            >
              {k === "Back" ? "⌫" : k.length > 1 ? k : k.toUpperCase()}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

export default Keyboard;