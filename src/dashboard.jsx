import { Play, Pause, X, RotateCcw } from "lucide-react";
import { useEffect } from "react";
import { useState, useRef } from "react"; 
import confetti from "canvas-confetti";


const Dashboard = () => {
  const [text, setText] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [timer, setTimer] = useState(30);
  const times = [30, 60, 90, 120];
  const [timeLeft, setTimeLeft] = useState(30);
  const [counts, setCounts] = useState([]);
  const [typed, setTyped] = useState("");
  const [best, setBest] = useState(() => Number(localStorage.getItem("typrr-best")) || 0);
  const [isRecord, setIsRecord] = useState(false);

  const [play, setPlay] = useState(false);
  const inputRef = useRef(null);
  const boxRef = useRef(null);
  const cursorRef = useRef(null);

  //Output Results
  const elapsed = timer - timeLeft;
  const correct = typed.split("").filter((c, i) => c === text[i]).length;
  
  const wpm = elapsed ? Math.round(correct / 5 / (elapsed / 60)) : 0;
  const acc = typed.length ? Math.round((correct / typed.length) * 100) : 0;

  const perSec = Array.from({ length: elapsed }, (_, i) => counts[i] || 0);
  const mean = perSec.reduce((a, b) => a + b, 0) / (elapsed || 1);
  const variance = perSec.reduce((a, b) => a + (b - mean) ** 2, 0) / (elapsed || 1);
  const consistency = mean
    ? Math.max(0, Math.round(100 * (1 - Math.sqrt(variance) / mean)))
    : 0;
  //api call to load text
  const loadText = async () => {
    try {
      const res = await fetch("https://dummyjson.com/quotes/random/10");
      const data = await res.json();
  
      const clean = data
        .map(q => q.quote)
        .join(" ")
        .toLowerCase()
        .replace(/[^a-z\s]/g, "") //this forces to only letter and spaces only
        .replace(/\s+/g, " ")
        .trim();
  
      setText(clean);
    } catch {
      setText("could not load new words please check your network and try again");
    }
  }

  useEffect(() => {
    const box = boxRef.current;
    const cursor = cursorRef.current;
    if (box && cursor) {
      box.scrollTop = cursor.offsetTop - cursor.offsetHeight;
    }
  }, [typed]);
  
  useEffect(() => {
    if (timeLeft === 0) {
      setModalOpen(true);
      setPlay(false);
      
    }
  }, [timeLeft])

  useEffect(() => {
    loadText();
  }, []);

  useEffect(() => {
    if (!modalOpen || wpm <= best) return;
    setBest(wpm);
    setIsRecord(true);
    localStorage.setItem("typrr-best", wpm);
    confetti();
  }, [modalOpen]);
  
  useEffect(() => {
    if (play) inputRef.current.focus();
  }, [play]);
  
  //Game Functionalities
  useEffect(() => {
    if (!play || timeLeft === 0) return;
    const id = setInterval(() => setTimeLeft(s => s - 1), 1000);

    return () => clearInterval(id);
  }, [play, timeLeft]);

  const reset = (t = timer) => {
    setTimer(t);
    setTimeLeft(t);
    setTyped("");
    loadText();
    setCounts([]);
    setIsRecord(false);
    setPlay(false);
    setModalOpen(false);
  }

  const handleType = (e) => {
    const value = e.target.value;
    if (value.length > typed.length) {
      const sec = timer - timeLeft;
      setCounts(prev => {
        const next = [...prev];
        next[sec] = (next[sec] || 0) + 1
        return next
      });
    }
    setTyped(value);

    if (value.length === text.length) {
      setPlay(false);
      setModalOpen(true);
    }
  };
  
  return (
    <div className="min-h-screen relative isolate flex flex-col items-center  bg-linear-to-br from-slate-950 via-blue-950 to-blue-700 overflow-hidden w-full">
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-blue-500/20 blur-3xl -z-10" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-cyan-400/20 blur-3xl -z-10" />

      <header className="w-full max-w-3xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-cyan-400">Typrr</h1>
      </header>

      <main>
      <div className="h-10 w-screen px-15 my-3 flex flex-row justify-between">
        <div className="relative grid grid-cols-4 w-64 p-2 rounded-full bg-amber-200">
          {/* <p className="font-bold">30s</p>
          <p className="font-bold">60s</p>
          <p className="font-bold">90s</p>
          <p className="font-bold">120s</p>*/}
          <span
            className="absolute top-1 bottom-1 left-1 w-[calc((100%-0.5rem)/4)] rounded-full bg-blue-900 transition-transform"
            style={{ transform: `translateX(${times.indexOf(timer) * 100}%)` }}
          />
          {times.map(t => (
            <button
              key={t}
              onClick={() => {
                reset(t);
              }}
              className={`relative py-1 font-bold ${timer === t ? "text-white" : "text-blue-900"}`}
            >
              {t}s
            </button>
          ))}
        </div>

        <div>
          {play ? (
              
            <button
              className="bg-red-500 rounded-xl w-25 h-10 text-blue-300 font-bold border-blue-200 hover:bg-amber-200 hover:text-black flex items-center justify-center"
              onClick={() => {setPlay(false)}}
            >
            <span className="flex items-center gap-2">
              <Pause className="w-5 h-5" /> Pause
            </span>
          </button>
    
          ): (
          <button
            className="bg-amber-50 rounded-xl w-25 h-10 text-blue-300 font-bold border-blue-200 hover:bg-amber-200 hover:text-black flex items-center justify-center"
            onClick={() => {setPlay(true)}}
          >
            <span className="flex items-center gap-2">
              <Play className="w-5 h-5" /> Play
            </span>
      </button>
          )}
        </div>
        </div>

        {/* above the box*/}
        <div className="flex gap-6 text-3xl font-mono text-cyan-400">
          <span>{timeLeft}s</span>
          <span className="text-slate-400">{wpm} wpm</span>
        </div>
        
      
      <div className="p-5 w-full">
        <div className="bg-white/5 border border-white/10 backdrop-blur w-full max-w-3xl min-h-70 max-h-100 mx-auto px-4 rounded-2xl overflow-hidden">
          {/*Typing Cursor */}
            {/* <div className="bg-black w-2 h-6 mt-2"></div>*/}
            <label className="p-2 relative block cursor-text overflow-hidden">
              <input
                className="absolute opacity-0 w-full"
                value={typed}
                onChange={handleType}
                maxLength={text.length}
                disabled={!play}
                ref={inputRef}
              />
            <div ref={boxRef} className="relative h-60 overflow-hidden">
              <p className="text-4xl font-mono whitespace-pre-wrap">
                            {text.split("").map((char, i) => {
                              const isCursor = i === typed.length;
                              let color = "text-slate-400";
                              if (i < typed.length) {
                                color = typed[i] === char
                                  ? "text-white"
                                  : "text-red-400 bg-red-500/20"
                              }
                              return <span ref={isCursor ? cursorRef : null} key={i} className={`border-l-2 border-cyan-400 ${isCursor && play ? "border-blue-600 animate-pulse" : "border-transparent"} ${color}`}>{char}</span>;
                            })}
                            </p>
            </div>
            </label>
        </div>
      </div>

      {/*Timer indicator */}
      <div className="flex justify-between items-center w-3/5">
        <div className="w-40 bg-green-500 h-15 rounded-full flex items-center justify-center">
          <p className="text-white font-bold text-5xl">{String(Math.trunc(timeLeft / 60)).padStart(2,"0")}:{String(timeLeft % 60).padStart(2,"0")}</p>
        </div>
        <div className="bg-white rounded-full p-2 hover:translate-0.5">
          <button
              onClick={() => reset()}
          >
            <RotateCcw></RotateCcw>
          </button>
        </div>
      </div>
      </main>
      
      {/*Modal Layout for Result*/}
      {modalOpen && (
        <>
        <div className="fixed inset-0 bg-black/60 z-10" />
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-[90%] max-w-md max-h-[85vh] bg-slate-900 border border-white/10 rounded-2xl shadow-2xl p-4 pb-7">
          <div className="flex flex-col items-center justify-center">
            <div className="flex w-full items-center justify-end p-2">
              <button
                className="border border-2 rounded-md hover:translate-0.5"
                onClick={() =>  reset()}
              >
                <X className="text-red-800"></X>
              </button>
            </div>
          <div className="flex flex-col items-center justify-center w-full">
              <h2 className="font-bold text-white text-4xl">Result</h2>
              <div className="flex justify-between w-3/5">
                <p className="text-white font-bold">WPM:</p>
                  <p className="text-7xl font-bold text-cyan-400">{wpm}</p>
                  {isRecord && <p className="text-white">New record!</p>}
                  <p className="text-slate-400">Best: {best} wpm</p>
              </div>
              <div className="flex justify-between w-3/5">
                <p className="text-white font-bold">Accuracy:</p>
                <p className="text-white font-bold">{acc}%</p>
              </div>
              <div className="flex justify-between w-3/5">
                <p className="text-white font-bold">Consistency:</p>
                <p className="text-white font-bold">{consistency}%</p>
              </div>
              <div className="flex justify-between w-3/5">
                <p className="text-white font-bold">Time:</p>
                <p className="text-white font-bold">{elapsed}s</p>
              </div>
            </div>
          </div>
          </div>
        </>
      )}
        </div>
      )
}

export default Dashboard;