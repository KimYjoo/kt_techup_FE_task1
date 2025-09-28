import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import MainPage from './scripts/GameMain'
import GameSetting from './scripts/GameSetting'
import GameBoard from './scripts/GameBoard'
import { BrowserRouter, Routes, Route } from "react-router-dom";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <h1>고양이 경주</h1>  
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<MainPage/>}/>
            <Route path="/setting" element={<GameSetting/>}/>
            <Route path="/board" element={<GameBoard/>}/>
        </Routes>
    </BrowserRouter>
  </StrictMode>,
)
