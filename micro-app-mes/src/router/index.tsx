import Root from "../pages/Root";
import Home from "../pages/Home";
import { createBrowserRouter } from "react-router";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
  },
  {
    path: "/home",
    element: <Home />,
  },
  {
    path: "/root",
    element: <Home />,
  },
]);

export default router;
