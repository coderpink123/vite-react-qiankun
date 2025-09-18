import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import {
  // initGlobalState,
  // MicroAppStateActions,
  registerMicroApps,
  start,
} from "qiankun";
import { RouterProvider } from "react-router";
import router from "./router/index.tsx";
// import App from "./App.tsx";

// // 定义全局状态
// const actions: MicroAppStateActions = initGlobalState();

// actions.onGlobalStateChange((state, prev) => {
//   // state: 变更后的状态; prev 变更前的状态
//   console.log(state, prev);
// });
// actions.setGlobalState(state);
// actions.offGlobalStateChange();

registerMicroApps([
  {
    name: "micro-app-eib",
    entry: "http://localhost:3001/",
    container: "#container",
    activeRule: "/mos-eib",
    loader: (loading) => {
      console.log("子应用加载状态:", loading);
    },
    // 子应用的生命周期函数
    props: {
      // 可以传递一些数据给子应用
      name: "micro-app-eib",
    },
  },
  // {
  //   name: "micro-app-mes",
  //   entry: "http://localhost:3002/",
  //   container: "#container",
  //   activeRule: "/mos-mes",
  //   loader: (loading) => {
  //     console.log("子应用加载状态:", loading);
  //   },
  //   // 子应用的生命周期函数
  //   props: {
  //     // 可以传递一些数据给子应用
  //     name: "micro-app-mes",
  //   },
  // },
]);

start();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
    {/* <App /> */}
  </StrictMode>
);
