import { useState } from "react"

import Sidebar from "./components/Sidebar"

import Dashboard from "./pages/Dashboard"

import CreateUser from "./pages/CreateUser"

import ApplyLoan from "./pages/ApplyLoan"

import LoanManager from "./pages/LoanManager"

import Login from "./pages/Login"



function App(){

const [page,setPage] = useState("dashboard")

const [isLoggedIn,setIsLoggedIn] = useState(false)



if(!isLoggedIn){

return <Login setIsLoggedIn={setIsLoggedIn}/>
}



return(

<div className="flex">

<Sidebar setPage={setPage}/>



<div className="flex-1 bg-gray-100 min-h-screen p-8">

{page==="dashboard" && <Dashboard/>}

{page==="createUser" && <CreateUser/>}

{page==="applyLoan" && <ApplyLoan/>}

{page==="loans" && <LoanManager/>}

</div>



</div>

)

}



export default App