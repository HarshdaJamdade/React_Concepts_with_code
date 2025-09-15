
import { useState } from "react"
import Header from "./Header"


function App()
{

  const [counter,setCounter]=useState(0)

  return(
    <div>
    <Header />
    
    <h1>Jay Ganesh</h1>

    <h1>counter value : {counter}</h1>
    <button onClick={()=>setCounter(counter+1)}>Increase Counter value</button>
    </div>
  )
}

export default App;