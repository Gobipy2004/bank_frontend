export default function Sidebar({setPage}){

return(

<div className="h-screen w-60 bg-blue-900 text-white p-5">

<h1 className="text-2xl font-bold mb-8">
MyBank
</h1>

<ul className="space-y-4">

<li
className="cursor-pointer hover:text-yellow-300"
onClick={()=>setPage("dashboard")}
>
Dashboard
</li>

<li
className="cursor-pointer hover:text-yellow-300"
onClick={()=>setPage("createUser")}
>
Create User
</li>

<li
className="cursor-pointer hover:text-yellow-300"
onClick={()=>setPage("applyLoan")}
>
Apply Loan
</li>

<li
className="cursor-pointer hover:text-yellow-300"
onClick={()=>setPage("loans")}
>
View Loans
</li>

</ul>

</div>

)

}