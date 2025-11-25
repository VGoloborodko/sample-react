import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Stylekit from "./app/stylekit/Stylekit";
import Main from "./app/pages/Main";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/stylekit" element={<Stylekit />} />
        <Route path="/main" element={<Main />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;
