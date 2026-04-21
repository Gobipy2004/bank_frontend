import { useEffect, useState } from "react"

import {
BarChart,
Bar,
XAxis,
YAxis,
CartesianGrid,
Tooltip,
ResponsiveContainer
} from "recharts"



export default function Dashboard(){

const [data,setData] = useState([])

const [total,setTotal] = useState(0)



useEffect(()=>{

loadDashboard()

},[])



const loadDashboard = async()=>{

const res = await fetch(
"http://localhost:8080/api/loan/all"
)

const loans = await res.json()



const approved =
loans.filter(l=>l.status==="APPROVED").length



const pending =
loans.filter(l=>l.status==="PENDING").length



const rejected =
loans.filter(l=>l.status==="REJECTED").length



setTotal(loans.length)



setData([
{ name:"Approved", value: approved },
{ name:"Pending", value: pending },
{ name:"Rejected", value: rejected }
])

}



return(

<div>

<h2 className="text-2xl font-bold mb-6">
Dashboard Analytics
</h2>



<div className="bg-white p-6 rounded-xl shadow">

<h3 className="text-lg mb-4">
Loan Status Chart
</h3>



<ResponsiveContainer width="100%" height={300}>

<BarChart data={data}>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis dataKey="name"/>

<YAxis/>

<Tooltip/>

<Bar dataKey="value" />

</BarChart>

</ResponsiveContainer>



</div>



<p className="mt-4 font-bold">
Total Loans: {total}
</p>



</div>

)

}