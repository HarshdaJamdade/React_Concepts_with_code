import { useState } from "react"

function App() {
  const [name,setname]=useState("")
  const [email,setemail]=useState("")
  const [password,setpassword]=useState("")

  return (
    <form action={""} method="get">
    
      <div>
        <h1>Controlled Component by using State</h1>
        <input type="text" value={name} onChange={(event)=>setname(event.target.value)} placeholder="Name"></input>
        <br></br>
        <input type="text" value={email} onChange={(event)=>setemail(event.target.value)} placeholder="Email"></input>
        <br></br>
        <input type="text" value={password} onChange={(event)=>setpassword(event.target.value)} placeholder="Password"></input>
        <br></br>
        <h1>{name}</h1>
        <h1>{email}</h1>
        <h1>{password}</h1>

        <button onClick={()=>{setname("");setemail("");setpassword("")}}>Clear</button>
      </div>
     </form> 
  )
}

export default App
