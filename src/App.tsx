import { useEffect, useState } from "react";
import "./App.css";
import PromptText from "./components/PromptText";
import { generatePrompt } from "./utils/generatePrompt";
import { calculateStats } from "./utils/calculateStats";

function App() {
  const [prompt, setPrompt] = useState<string>("");
  const [typed, setTyped] = useState<string>("");
  const [timeLeft, setTimeLeft] = useState<number>(30);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [wpm, setWpm] = useState<number>(0);
  const [accuracy, setAccuracy] = useState<number>(0);

  useEffect(() => {
    setPrompt(generatePrompt());
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!timerRunning && e.key.length === 1) setTimerRunning(true);

      if (timeLeft > 0) {
        if (e.key.length === 1) {
          setTyped((prev) => {
            const newTyped = prev + e.key;

            if (newTyped.length > prompt.length * 0.9) {
              setPrompt((prevPrompt) => prevPrompt + " " + generatePrompt());
            }

            return newTyped;
          });
        } else if (e.key === "Backspace") {
          setTyped((prev) => prev.slice(0, -1));
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [timerRunning, timeLeft, prompt]);

  useEffect(() => {
    if (!timerRunning) return;

    if (timeLeft === 0) {
      setTimerRunning(false);
      const stats = calculateStats(typed, prompt, 30);
      setWpm(stats.wpm);
      setAccuracy(stats.accuracy);
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timerRunning, timeLeft]);

  return (
    <div className="bg-green-950 h-screen">
      <div>
        {timerRunning ? (
          <div className="text-amber-50 text-3xl font-bold m-6">{timeLeft}</div>
        ) : (
          <button
            className="bg-gray-400 items-center justify-center text-white rounded hover:bg-gray-600 font-semibold flex gap-2 p-2 m-4"
            onClick={() => {
              setTyped("");
              setTimeLeft(100);
              setTimerRunning(false);
              setPrompt(generatePrompt());
              setWpm(30);
              setAccuracy(0);
            }}
          >
            Restart
          </button>
        )}
      </div>

      <div className="border-2 m-4 rounded-xl border-gray-400 overflow-hidden">
        <PromptText prompt={prompt} typed={typed} />
      </div>

      {timeLeft === 0 && (
        <div className="mt-6 flex items-center justify-center">
          <div className="border-2 border-gray-400 rounded-2xl p-2 mb-4 text-gray-400">
            <div className="text-2xl font-bold">Results</div>
            <div className="text-lg">{wpm} words per minute</div>
            <div>{accuracy}% Accuracy</div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
