import { useState } from 'react'

import './App.css'
import FacialExpression from './components/FacialExpression'
// import MoodSongs from './components/songs'
import MoodSongs from './components/moodsongs'

function App() {
   const [songs,setSongs] = useState([
     
  
    ])
  

  return (
    <>
      <div className="App">
      <FacialExpression  setSongs={setSongs}/>
      <MoodSongs songs={songs}/>
    </div>
    </>
  )
}

export default App
