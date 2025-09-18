import Root from "../pages/Root";
import Home from "../pages/Home";
import { createBrowserRouter } from "react-router";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
  },
  {
    path: "/mos-mes",
    element: <Home />,
  },
  {
    path: "/mos-eib",
    element: <Home />,
  },
]);

export default router;
