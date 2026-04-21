import { useState } from "react"

export default function LoanManager(){

const [userid,setUserid] = useState("")
const [loans,setLoans] = useState([])



const getLoans = async () => {

const res = await fetch(
"http://localhost:8080/api/loan/user/" + userid
)

const data = await res.json()

setLoans(data)

}



const approveLoan = async (id) => {

await fetch(
"http://localhost:8080/api/loan/approve/" + id,
{ method:"PUT" }
)

getLoans()

}



const rejectLoan = async (id) => {

await fetch(
"http://localhost:8080/api/loan/reject/" + id,
{ method:"PUT" }
)

getLoans()

}



return(

<div>

<h2 className="text-2xl font-bold mb-6">
Loan Manager
</h2>



<input
type="number"
placeholder="Enter User ID"
className="border p-2 rounded mr-3"
onChange={(e)=>setUserid(e.target.value)}
/>



<button
className="bg-blue-600 text-white px-4 py-2 rounded"
onClick={getLoans}
>
Search
</button>



<table className="w-full mt-6 bg-white shadow rounded">

<thead>

<tr className="bg-gray-200">

<th className="p-3">ID</th>

<th>Amount</th>

<th>Status</th>

<th>Balance</th>

<th>Action</th>

</tr>

</thead>



<tbody>

{loans.map(l=>(

<tr key={l.id} className="text-center border-b">

<td className="p-3">{l.id}</td>

<td>{l.amount}</td>

<td>

<span className="px-2 py-1 rounded text-white
bg-blue-500">

{l.status}

</span>

</td>

<td>{l.balance}</td>



<td>

<button
className="bg-green-600 text-white px-3 py-1 rounded mr-2"
onClick={()=>approveLoan(l.id)}
>
Approve
</button>



<button
className="bg-red-600 text-white px-3 py-1 rounded"
onClick={()=>rejectLoan(l.id)}
>
Reject
</button>

</td>

</tr>

))}

</tbody>

</table>

</div>

)

}