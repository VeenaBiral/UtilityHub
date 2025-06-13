import { useState } from "react";
import '../App.css';

const Counter = () => {
  const[value , setValue] = useState(0)
  
  return(
    <>
    <div className="counter">
    <button className= "btn" onClick={() => setValue(value - 1)}>-</button>
    <h1>{value}</h1>
    <button className= "btn" onClick={() => setValue(value + 1)}>+</button>
    </div>
    </>
  )
};

export default Counter;