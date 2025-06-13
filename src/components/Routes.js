import { createBrowserRouter } from "react-router";
import App from "../App";
import Counter from "./Counter";
import DigitalClock from "./DigitalClock";
import StopWatch from "./StopWatch";

const Routes = createBrowserRouter([
  {
    path :'/',
    element:<App/>
  },
  {
    path:'/counter',
    element:<Counter/>
  },
  {
    path:'/digitalclock',
    element: <DigitalClock/>
  },
  {
    path:'/stopwatch',
    element: <StopWatch />
  }
])

export default Routes;