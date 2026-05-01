import './App.css'
import Navbar from './Navbar.jsx'
import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './routes/Home.jsx'
import SatuMare from './routes/Sm.jsx'
import Program from './routes/Program.jsx'
import Toggle from './Toggle.jsx'
import useLocalStorage from 'use-local-storage'

function App() {

  const preference = window.matchMedia("(prefers-color-scheme:light)").matches
  const [isLight, setIsLight] = useLocalStorage(preference);

  

  return(
    <div className='App1' data-theme={isLight ? "light" : "dark"}>
      <Toggle isChecked={isLight} handleChange={() => setIsLight(!isLight)}/> 
      <div className='navbar'>
            <Navbar className='nuTotEcranul'/>
            <Routes>
              <Route path='/' element={<Navigate to="/home" replace />} />
              <Route path='/home' element={<Home />}/>
              <Route path='/program' element={<Program />}/>
              <Route path='/sm' element={<SatuMare />}/>

            </Routes>
      </div>
    </div>
  );
}

export default App;
