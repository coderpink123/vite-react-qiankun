import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

import {
  renderWithQiankun,
  qiankunWindow,
} from "vite-plugin-qiankun/dist/helper";
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router";
// import { RouterProvider } from "react-router";
// import router from "./router/index.tsx";

let root: ReactDOM.Root;
function render() {
  if (typeof window !== "undefined") {
    const container = qiankunWindow.__POWERED_BY_QIANKUN__
      ? document.getElementById("container")
      : document.getElementById("root");

    if (!container) {
      console.error("----未找到目标容器----");
    } else {
      root = ReactDOM.createRoot(container);
      root.render(
        <React.StrictMode>
          {/* <RouterProvider router={router}></RouterProvider> */}
          <BrowserRouter
            basename={qiankunWindow.__POWERED_BY_QIANKUN__ ? "/mos-mes" : "/"}
          >
            <App />
          </BrowserRouter>
        </React.StrictMode>
      );
    }
  } else {
    createRoot(document.getElementById("root")!).render(
      <StrictMode>
        {/* <RouterProvider router={router}></RouterProvider> */}
        <BrowserRouter />
        <App />
      </StrictMode>
    );
  }
}

// 独立运行时直接渲染
if (!qiankunWindow.__POWERED_BY_QIANKUN__) {
  render();
}

export async function bootstrap() {
  console.log("react app bootstraped");
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function mount(props: any) {
  // 接收主应用传递过来的信息
  console.log(
    "props from main framework=====",
    props,
    props.container.querySelector("#root")
  );
  render();
}

export async function unmount() {
  root.unmount();
  console.log("unmountunmountunmountunmountunmount");
}

export async function update() {
  throw new Error("Function not implemented.");
}

renderWithQiankun({
  bootstrap,
  mount,
  unmount,
  update,
});
