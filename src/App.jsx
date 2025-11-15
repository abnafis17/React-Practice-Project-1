import { LoadingScreen } from './components/LoadingScreen'
import './App.css'
import './index.css'
import { useState } from 'react'
import { Navbar } from './components/sections/Navbar'
import UserDashboard from './components/UserDashboard'

function App() {
  const [isLoad, setIsLoad] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      {!isLoad && <LoadingScreen onComplete = {()=> setIsLoad(true)}/>} {" "}
      <div className= {`min-h-screen transition-opacity duration-700 ${isLoad ? "opacity-100" : "opacity-0"} bg-block text-gray-100`}>
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen}/>

      <div className="App"> <UserDashboard /> </div>
      
      </div>
    </>
  )
}

export default App
