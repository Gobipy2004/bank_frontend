import { useState } from "react"

export default function CreateUser(){

const [name,setName] = useState("")
const [email,setEmail] = useState("")
const [password,setPassword] = useState("")
const [msg,setMsg] = useState("")

const saveUser = async () => {

const res = await fetch("http://localhost:8080/api/user/save",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body: JSON.stringify({
name,
email,
password
})

})

const data = await res.json()

setMsg("User created. ID = " + data.uid)

}

return(

<div className="flex justify-center items-center h-full">

<div className="bg-white p-8 rounded-xl shadow-lg w-96">

<h2 className="text-2xl font-bold mb-6 text-center">
Create User
</h2>

<input
type="text"
placeholder="Enter name"
className="border p-2 w-full mb-4 rounded"
onChange={(e)=>setName(e.target.value)}
/>

<input
type="email"
placeholder="Enter email"
className="border p-2 w-full mb-4 rounded"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Enter password"
className="border p-2 w-full mb-4 rounded"
onChange={(e)=>setPassword(e.target.value)}
/>

<button
className="bg-blue-600 text-white w-full p-2 rounded hover:bg-blue-700"
onClick={saveUser}
>
Create
</button>

<p className="text-green-600 mt-4 text-center">
{msg}
</p>

</div>

</div>

)

}