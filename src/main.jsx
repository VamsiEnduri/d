import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import ContextAmp from "./ContextAmp.jsx";
ReactDOM.createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
     <ContextAmp  child={ <App />}/>
    </BrowserRouter>
  </StrictMode>,
);
