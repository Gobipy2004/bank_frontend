    import { useState } from "react"

export default function ApplyLoan(){

const [userid,setUserid] = useState("")
const [amount,setAmount] = useState("")
const [msg,setMsg] = useState("")

const applyLoan = async () => {

const res = await fetch(
"http://localhost:8080/api/loan/apply/" + userid,
{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body: JSON.stringify({
amount
})

})

const data = await res.text()

setMsg(data)

}

return(

<div className="flex justify-center items-center h-full">

<div className="bg-white p-8 rounded-xl shadow-lg w-96">

<h2 className="text-2xl font-bold mb-6 text-center">
Apply Loan
</h2>


<input
type="number"
placeholder="Enter User ID"
className="border p-2 w-full mb-4 rounded"
onChange={(e)=>setUserid(e.target.value)}
/>


<input
type="number"
placeholder="Enter Amount"
className="border p-2 w-full mb-4 rounded"
onChange={(e)=>setAmount(e.target.value)}
/>


<button
className="bg-green-600 text-white w-full p-2 rounded hover:bg-green-700"
onClick={applyLoan}
>
Apply Loan
</button>


<p className="text-blue-600 mt-4 text-center">
{msg}
</p>

</div>

</div>

)

}