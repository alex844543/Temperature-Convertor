import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [unit , setUnit] = useState('');
  const [temperature , setTemperature] = useState(null);
  const [conveted , setConveted] = useState(0);


  const ceL = ()=>{
    setConveted((temperature * 9/5) + 32) 
    setUnit('C')
  }

  const fel = ()=>{
    setConveted((temperature - 32) * 5/9);
    setUnit('F')
  }
  return (
    <>
    <div className='heading'><h1>Temperature Convertor</h1>
    </div>
    <div className='container'>
      <input type='number' value ={temperature} placeholder='Add Any Value' onChange={(e) => setTemperature(e.target.value)}></input>
      <h3>{conveted.toFixed(2)}{unit}</h3>
      <button onClick={ceL}>Celcius</button>
      <button onClick={fel}>Faranite</button>

    </div>
    
    </>
  )
}

export default App
