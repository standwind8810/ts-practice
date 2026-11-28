import { useState } from "react";
import { judge, validateGuess } from "../lib/numberGuess";

export function NumberGuess() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const answer = 42;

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
  }

  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <p>入力中：{text}</p>
      <button type="button" onClick={handleReset}>
        消す
      </button>
      <button type="button" onClick={handleGuess}>
        答える
      </button>
      <p>結果：{result}</p>
    </div>
  );
}
