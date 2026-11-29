import { useState } from "react";
import { createAnswer, judge, validateGuess } from "../lib/numberGuess";
import { Panel } from "./Panel";

export function NumberGuess() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [answer, setAnswer] = useState(() => createAnswer());
  const [history, setHistory] = useState<number[]>([]);
  const isCorrect = result === "correct";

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
    setHistory((h) => [...h, validated.value]);
  }

  function handleRestart() {
    setAnswer(createAnswer());
    setHistory([]);
    setResult("");
    setText("");
  }

  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={isCorrect}
      />
      {text !== "" && <p>入力中：{text}</p>}
      <button type="button" onClick={handleReset} disabled={text === ""}>
        消す
      </button>
      <button type="button" onClick={handleGuess} disabled={isCorrect}>
        答える
      </button>
      {result !== "" && <p>結果：{result}</p>}
      {isCorrect && <p>正解です！</p>}
      {isCorrect && (
        <button type="button" onClick={handleRestart}>
          もう一度
        </button>
      )}
      <p>回数：{history.length}</p>
      <Panel title="履歴">
        <ul>
          {history.map((guess, i) => (
            <li key={i}>{guess}</li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}
