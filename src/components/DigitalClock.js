import {useState, useEffect} from 'react'

const DigitalClock = () =>{
 const [timer , setTimer] = useState(new Date())
 
 useEffect(()=>{
   const interval = setInterval(() =>{
     setTimer(new Date())
   },1000)
   
   return () => clearInterval(interval)

 },[])

   return(
    <>
    <div className='clock-container'>
     {timer.toLocaleTimeString()} 
     </div>
    </>
   )
};

export default DigitalClock;