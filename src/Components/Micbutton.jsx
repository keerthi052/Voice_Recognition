export default function MicButton({ listening, start, stop }) {

  return (

    <button
      onClick={listening ? stop : start}
      className={listening ? "mic listening" : "mic"}
    >
      🎤
    </button>

  );
}