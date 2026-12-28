import { Play, Pause, X, Clock, ChevronDown } from "lucide-react";
import { useEffect } from "react";
import { useState, useRef } from "react";

const Dashboard = () => {
  const [modalOpen, setModalOpen] = useState(true);
  const [timer, setTimer] = useState(30);
  const times = [30, 60, 90, 120];
  const [timeLeft, setTimeLeft] = useState(30);
  const [typed, setTyped] = useState("");

  const [play, setPlay] = useState(false);
  const inputRef = useRef(null);

  const wpm = 0;
  const acc = 0;
  const consistency = 0;

  useEffect(() => {
    if (play) inputRef.current.focus();
  }, [play]);
  
  //Game Functionalities
  useEffect(() => {
    if (!play || timeLeft === 0) return;
    const id = setInterval(() => setTimeLeft(s => s - 1), 1000);

    return () => clearInterval(id);
  }, [play, timeLeft]);
  
  const typrr = "The boy went to the palace but he never got a friend to his name and that is why he remains the smartest person on earth and I dont know why because he is such a fine boy";
  
  return (
    <div className="min-h-screen relative flex flex-col items-center  bg-linear-to-br from-slate-950 via-blue-950 to-blue-700 overflow-hidden w-full">
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-blue-500/20 blur-3xl" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-cyan-400/20 blur-3xl" />

      <div className="relative text-center px-6 w-screen flex justify-between bg-amber-300 py-5">
        <div>
          <h1 className="text-5xl font-bold text-blue-700">Typpr</h1>
          <h3 className="text-blue-600 pt-2">Test your typing speed!</h3>
        </div>
      </div>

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
                setTimer(t);
                setTimeLeft(t);
                setPlay(false);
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
      
      <div className="p-5 w-full">
        <div className="bg-amber-50 w-full max-w-3xl min-h-100 mx-auto px-4 rounded-2xl -z-10 overflow-hidden">
          {/*Typing Cursor */}
            {/* <div className="bg-black w-2 h-6 mt-2"></div>*/}
            <label className="p-2 relative block cursor-text overflow-hidden">
              <input
                className="absolute opacity-0 w-full"
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                disabled={!play}
                ref={inputRef}
              />
              
              <p className="text-4xl font-mono whitespace-pre-wrap">
              {typrr.split("").map((char, i) => {
                const isCursor = i === typed.length;
                let color = "text-gray-400";
                if (i < typed.length) {
                  color = typed[i] === char
                    ? "text-gray-900"
                    : "text-red-600 bg-red-200"
                }
                return <span key={i} className={`border-l-2 ${isCursor && play ? "border-blue-600 animate-pulse" : "border-transparent"} ${color}`}>{char}</span>;
              })}
              </p>
            </label>
        </div>
      </div>

      {/*Timer indicator */}
      <div className="flex justify">
        <div className="w-40 bg-green-500 h-15 rounded-full flex items-center justify-center">
          <p className="text-white font-bold text-5xl">{String(Math.trunc(timeLeft / 60)).padStart(2,"0")}:{String(timeLeft % 60).padStart(2,"0")}</p>
        </div>
      </div>

      {/*Modal Layout for Result*/}
      {modalOpen && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-[90%] max-w-md max-h-[85vh] bg-blue-500 shadow-2xl p-4 pb-7">
          <div className="flex flex-col items-center justify-center">
            <div className="flex w-full items-center justify-end p-2">
              <button
                className="border border-2 rounded-md hover:translate-0.5"
                onClick={() =>  {setModalOpen(false)}}
              >
                <X className="text-red-800"></X>
              </button>
            </div>
          <div className="flex flex-col items-center justify-center w-full">
              <h2 className="font-bold text-white text-4xl">Result</h2>
              <div className="flex justify-between w-3/5">
                <p className="text-white font-bold">WPM:</p>
                <p className="text-white font-bold">{wpm}</p>
              </div>
              <div className="flex justify-between w-3/5">
                <p className="text-white font-bold">Accuracy:</p>
                <p className="text-white font-bold">{acc}</p>
              </div>
              <div className="flex justify-between w-3/5">
                <p className="text-white font-bold">Consistency:</p>
                <p className="text-white font-bold">{consistency}</p>
              </div>
              <div className="flex justify-between w-3/5">
                <p className="text-white font-bold">Time:</p>
                <p className="text-white font-bold">{timeLeft}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
    )
}

export default Dashboard;
