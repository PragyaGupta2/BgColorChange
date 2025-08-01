import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
function App() {
  const [color, setColor]=useState("olive")

  return (
    <>
     <div className="w-full h-screen duration-200" style={{backgroundColor: color}}>
      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2 ">
        <div className="flex flex-wrap justify-center gap-2 bg-amber-50 border-2 rounded-xl px-3 py-2 ">
          <button className="outline-2 w-30 rounded-2xl bg-red-700 font-bold px-2 py-2 cursor-pointer hover:bg-red-600" onClick={()=>setColor("red")}>Red</button>
          <button className="outline-2 w-30 rounded-2xl bg-blue-700 font-bold px-2 py-2 cursor-pointer hover:bg-blue-600" onClick={()=>setColor("blue")}>Blue</button>
          <button className="outline-2 w-30 rounded-2xl bg-orange-300 font-bold px-2 py-2 cursor-pointer hover:bg-orange-200" onClick={()=>setColor("coral")}>Coral</button>
          <button className="outline-2 w-30 rounded-2xl bg-pink-600 font-bold px-2 py-2 cursor-pointer hover:bg-pink-500" onClick={()=>setColor("deeppink")}>Pink</button>
        </div>
      </div>
     </div>
    </>
  )
}

export default App
