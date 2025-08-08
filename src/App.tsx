import React from 'react'
import Sidebar from './components/Sidebar.tsx'
import Header from './components/Header.tsx'
import MainContent from './components/MainContent.tsx'
import MobilePlayer from './components/MobilePlayer.tsx'
import './App.css'

function App() {
  return (
    <div className="app">
      <Sidebar />
      <div className="main-container">
        <Header />
        <MainContent />
      </div>
      <MobilePlayer />
    </div>
  )
}

export default App
