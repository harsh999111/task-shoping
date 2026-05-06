import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Shoping from './components/Shoping.jsx'
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<div className='p-6 text-center font-semibold'>Welcome to Shopping Cart</div>} />
          <Route path='shop' element={<Shoping/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
