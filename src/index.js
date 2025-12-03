import React from "react";
import * as ReactDOMClient from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "App";
import "./index.css";
import Header from "./pages/inc/Header";
import { Provider } from "react-redux"; // 1. Provider 임포트
import { store } from "./store/index"; // 2. Redux Store 임포트 (경로 확인)

const container = document.getElementById("root");

// Create a root.
const root = ReactDOMClient.createRoot(container);

root.render(
  // Provider를 최상단에 배치하여 App 및 Header 포함 모든 하위 컴포넌트에서 Redux 사용 가능
  <Provider store={store}>
    <BrowserRouter>
      {/* Header와 App 모두 Redux 상태를 사용할 수 있음 */}
      <Header />
      <App />
    </BrowserRouter>
  </Provider>
);
