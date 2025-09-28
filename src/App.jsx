import { useState } from 'react'
import './App.css'
import MainPage from './scripts/GameMain'
import GameSetting from './scripts/GameSetting'
import GameBoard from './scripts/GameBoard'
import { BrowserRouter, Routes, Route } from "react-router-dom";
function App() {
  
  
  return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<MainPage/>}/>
            <Route path="/setting" element={<GameSetting/>}/>
            <Route path="/game" element={<GameBoard/>}/>
        </Routes>
    </BrowserRouter>
  )
}

export default App
