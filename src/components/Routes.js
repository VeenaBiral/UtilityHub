import { createBrowserRouter } from "react-router";
import App from "../App";
import Counter from "./Counter";
import DigitalClock from "./DigitalClock";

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
  }
])

export default Routes;