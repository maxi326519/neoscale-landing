import { Route, Routes } from "react-router-dom";
import { useEffect } from "react";
import axios from "axios";
import AOS from "aos";

import Home from "./pages/Home";

import "react-quill/dist/quill.snow.css";
import "./App.css";

axios.defaults.baseURL = import.meta.env.VITE_APP_API_URL;

function App() {

  useEffect(() => {
    AOS.init({
      offset: 30,
    });
  }, []);

  return (
    <div className="w-screen h-screen">
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </div>
  );
}

export default App;
