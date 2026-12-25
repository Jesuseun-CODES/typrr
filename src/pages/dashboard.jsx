import { Play, Pause, Clock, ChevronDown } from "lucide-react";
import { useEffect } from "react";
import { useState } from "react";

const Dashboard = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [timer, setTimer] = useState(30);
  const [timingList] = useState(["30", "60", "90", "120"]);
  const times = [30, 60, 90, 120];
  const [timeLeft, setTimeLeft] = useState(0);
  const [typed, setTyped] = useState("");
  const correctChars = true; 

  const [play, setPlay] = useState(false);

  //Game Functionalities
  useEffect(() => {
    if (!play || timeLeft === 0) return;
    const id = setInterval(() => setTimeLeft(s => s - 1), 1000);
    return () => clearInterval(id);
  }, [play, timeleft]);
  
  const typrr = "The boy went to the palace but he never got a gun to his name and that is why Achiever remains the smartest person on earth and I dont know why because he is such a fine boy";
  return (
    <div className=" relative flex flex-col items-center  bg-linear-to-br from-slate-950 via-blue-950 to-blue-700 overflow-hidden w-full">
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-blue-500/20 blur-3xl" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-cyan-400/20 blur-3xl" />

      <div className="relative text-center px-6 w-screen flex justify-between bg-amber-300 py-5">
        <div>
          <h1 className="text-5xl font-bold text-blue-700">Typpr</h1>
          <h3 className="text-blue-600 pt-2">Test your typing speed!</h3>
        </div>
      </div>

      <div className="h-10 w-screen px-15 my-3 flex flex-row justify-between">
        <div className="rounded-sm w-25 h-15 bg-amber-200 flex items-center justify-center">
          <Clock className="text-black" />
          <p className="font-bold">{timer} s</p>
          <button
            className="pl-2"
          >
            <ChevronDown></ChevronDown>
          </button>
          {modalOpen && (
            <ul>
              {times.map(t => 
                <li key={t}>peeps</li>
              )}
            </ul>
          )}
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
      
      <div className="p-5">
        <div className="bg-amber-50 w-full max-w-3xl min-h-64 mx-auto px-4 rounded-2xl">
          <p className="p-2">Lorem ipsum dolor sit, amet consect consent and I mean just consent and look at this one looking at me what a beauty!</p>
          <input value={typed} onChange={e => setTyped(e.target.value)} />
        </div>
      </div>


      {/*Modal Layout*/}
      {modalOpen && (
        <div className="absolute z-10 mt-40 w-200 h-100 bg-blue-500 shadow-2xl ml-5">
          
        </div>
      )}
    </div>
    )
}

export default Dashboard;
