import { Link } from "react-router";

const App = () =>{
  return(
    <>
    <div className="app-container">
     <Link to = "/counter"> Counter App</Link>
     <Link to = '/digitalClock'>Digital Clock</Link>
     <Link to = '/stopwatch'>Stop Watch</Link>
     </div>
    </>
  )
};

export default App;