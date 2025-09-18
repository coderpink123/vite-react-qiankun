import reactLogo from "@/assets/react.svg";
// import viteLogo from "/bg.jpg";
const viteLogo = new URL("@/assets/bg.jpg", import.meta.url).href;
import "./App.css";
// import { RouterProvider } from "react-router";
// import router from "./router/index.tsx";

function App() {
  return (
    <>
      {/* <RouterProvider router={router}></RouterProvider> */}
      <div className="app-bg" style={{ background: `url('${viteLogo}')` }}>
        <img src={viteLogo} className="logo" alt="Vite logo" />
        <img src={reactLogo} className="logo react" alt="React logo" />
      </div>
      <h1>MES</h1>
    </>
  );
}

export default App;
