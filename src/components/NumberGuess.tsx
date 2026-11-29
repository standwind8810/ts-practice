import { useState } from "react";
import { createAnswer, judge, validateGuess } from "../lib/numberGuess";

export function NumberGuess() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [answer] = useState(() => createAnswer());
  const [tries, setTries] = useState(0);
  const [history, setHistory] = useState<number[]>([]);

  function handleReset() {
    setText("");
  }

  function handleGuess() {
    const validated = validateGuess(text);
    if (!validated.ok) {
      setResult(validated.error);
      return;
    }
    setResult(judge(validated.value, answer));
    setTries((t) => t + 1);
    setHistory((h) => [...h, validated.value]);
  }

  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      {text !== "" && <p>入力中：{text}</p>}
      <button type="button" onClick={handleReset}>
        消す
      </button>
      <button type="button" onClick={handleGuess}>
        答える
      </button>
      {result !== "" && <p>結果：{result}</p>}
      {result === "correct" && <p>正解です！</p>}
      <p>回数：{tries}</p>
      <ul>
        {history.map((guess, i) => (
          <li key={i}>{guess}</li>
        ))}
      </ul>
    </div>
  );
}
