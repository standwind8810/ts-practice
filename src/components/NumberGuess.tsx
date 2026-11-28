import { useState } from "react";

export function NumberGuess() {
  const [text, setText] = useState("");

  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <p>入力中：{text}</p>
    </div>
  );
}
