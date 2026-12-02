import { useState } from "react";
import { transforms, stats } from "./transforms.js";

export default function App() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [active, setActive] = useState(null);
  const [copied, setCopied] = useState(false);

  const apply = (t) => {
    setActive(t.id);
    setOutput(t.fn(input));
    setCopied(false);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };

  const s = stats(input);

  return (
    <main>
      <h1>Text utility</h1>

      <label htmlFor="input">Input</label>
      <textarea
        id="input"
        rows={7}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type or paste text here"
      />
      <p className="stats">
        {s.characters} characters · {s.words} words · {s.lines} lines
      </p>

      <div className="buttons" role="group" aria-label="Transformations">
        {transforms.map((t) => (
          <button key={t.id} className={active === t.id ? "on" : ""} onClick={() => apply(t)}>
            {t.label}
          </button>
        ))}
      </div>

      <label htmlFor="output">Output</label>
      <textarea id="output" rows={7} value={output} readOnly />

      <div className="actions">
        <button onClick={copy} disabled={!output}>
          {copied ? "Copied" : "Copy output"}
        </button>
        <button
          onClick={() => {
            setInput(output);
            setOutput("");
            setActive(null);
          }}
          disabled={!output}
        >
          Use output as input
        </button>
        <button
          onClick={() => {
            setInput("");
            setOutput("");
            setActive(null);
          }}
        >
          Clear
        </button>
      </div>
    </main>
  );
}
