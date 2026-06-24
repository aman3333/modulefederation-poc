import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import ValidateApp from "./ValidateApp";
import { store } from "shell/store";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <ValidateApp />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
