import React from 'react'
import { useState } from "react";
import Navbar from './components/Navbaar'
import Toolsbar from './components/Toolsbar'
import Bottombar from './components/BottomBar'
import PropertiesPanel from './components/PropertiesPanel'
import Canvas from './components/Canvas'

export const App = () => {
    const[activeTool, setActiveTool] = useState("Select");

  return (

    <div className="flex h-screen flex-col overflow-hidden bg-[#faf9ff]">
    
    <Navbar/>
    <main className="relative flex min-h-0 flex-1">
      <Toolsbar
      activeTool = {activeTool}
      setActiveTool = {setActiveTool}
      />
      
      <Canvas activeTool = {activeTool}/>
      <PropertiesPanel/>
    </main>
    <Bottombar/>

    </div>
  )
}

export default App;
