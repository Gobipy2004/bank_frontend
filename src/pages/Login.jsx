import { useState } from "react"

export default function Login({setIsLoggedIn}){

const [email,setEmail] = useState("")
const [password,setPassword] = useState("")
const [msg,setMsg] = useState("")

const login = async()=>{

// simple check (frontend only)

if(email==="admin@gmail.com" && password==="1234"){

setIsLoggedIn(true)

}

else{

setMsg("Invalid credentials")

}

}

return(

<div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-600 to-blue-900">

<div className="bg-white p-8 rounded-xl shadow-lg w-80">

<h2 className="text-2xl font-bold mb-6 text-center">
Bank Login
</h2>



<input
type="email"
placeholder="Email"
className="border p-2 w-full mb-4 rounded"
onChange={(e)=>setEmail(e.target.value)}
/>



<input
type="password"
placeholder="Password"
className="border p-2 w-full mb-4 rounded"
onChange={(e)=>setPassword(e.target.value)}
/>



<button
className="bg-blue-600 text-white w-full p-2 rounded hover:bg-blue-700"
onClick={login}
>
Login
</button>



<p className="text-red-500 mt-4 text-center">
{msg}
</p>



</div>

</div>

)

}