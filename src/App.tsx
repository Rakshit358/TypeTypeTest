import { useEffect, useState } from 'react'
import './App.css'

import  Header  from './components/Header'
import PromptText from './components/PromptText';
import { generatePrompt } from './utils/generatePrompt';
import { calculateStats } from './utils/calculateStats';

function App() {
  const [darkMode,setDarkMode] = useState<boolean>(false);
  const [prompt,setPrompt] = useState<string>("");
  const [typed,setTyped] = useState<string>("");
  const [timeLeft,setTimeLeft] = useState<number>(5);
  const [timerRunning,setTimerRunning] = useState<boolean>(false);
  const [wpm,setWpm] = useState<number>(0);
  const [accuracy,setAccuracy] = useState<number>(0);


  useEffect(() => {
    setPrompt(generatePrompt());
  },[]);

  useEffect(() => {
    const handleKeyDown = (e:KeyboardEvent) => {
      if(!timerRunning && e.key.length === 1)
        setTimerRunning(true)

      if(timeLeft > 0){
        if(e.key.length === 1) setTyped(prev => prev + e.key);
        else if(e.key === "Backspace") setTyped(prev => prev.slice(0,-1));
      }
    };

    window.addEventListener("keydown",handleKeyDown);
    return () => window.removeEventListener("keydown",handleKeyDown);
  },[timerRunning , timeLeft]);

  useEffect(() => {
    if(!timerRunning)
          return;
    
    if(timeLeft === 0){
      setTimerRunning(false);

      const stats = calculateStats(typed,prompt,30);
      setWpm(stats.wpm);
      setAccuracy(stats.accuracy);
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft(prev => prev-1);
    },1000);

    return () => clearInterval(interval);
  },[timerRunning,timeLeft])

  return (
    <div>        
        < Header darkMode={darkMode} toggleDarkMode={() => setDarkMode(d => !d)}/>
        <div className={`text-2xl font-bold m-6 ${timerRunning ? "opacity-100" : "opacity-0"}`}>
           {timeLeft}
        </div>
        <PromptText prompt={prompt} typed={typed} />
        {timeLeft === 0 && (
        <div className="mt-6 flex items-center justify-center">
          <div className="text-2xl">Results:</div>
          <div className='text-lg'>{wpm} words per minute</div>
          <div>Accuracy: {accuracy}%</div>
          <button
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            onClick={() => {
              setTyped("");
              setTimeLeft(30);
              setTimerRunning(false);
              setPrompt(generatePrompt());
              setWpm(0);
              setAccuracy(0);
            }}
          >
            Restart
          </button>
        </div>
      )}
    </div>
  )
}

export default App
