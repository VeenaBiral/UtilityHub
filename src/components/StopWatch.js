import { useState, useEffect } from "react";

const StopWatch = () => {
  const [timer, setTimer] = useState(0);
  const [isRunning , setIsRunning] = useState(false);

  useEffect(()=>{
   let time;
   if(isRunning){
     time = setInterval(() =>{
       setTimer((prev) => prev+1)
    },1000) 
   }
   return () => clearInterval(time)
  },[isRunning])

  return(
  <div className="stopwatch-container">
   <h1>{timer} Seconds</h1>
   <button className='button' onClick = {() => {setIsRunning(true)}}>Start</button>
   <button className='button' onClick = {() => {setIsRunning(false)}}>Stop</button>
   <button className='button' onClick = {() => {setTimer(0); setIsRunning(false)}}>Reset</button>
  </div>
  ) 
};

export default StopWatch;