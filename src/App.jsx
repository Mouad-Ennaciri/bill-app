import Persons from "./compoenents/Persons"
import Payement from "./compoenents/Payements"
import { data } from "./data"
import { useState } from "react";
import UsersPage from "./compoenents/UserPage";
function App() {
    const [currData,setCurrData]=useState(data);
  return (
    <div className="h-screen w-full flex flex-row items-center justify-center bg-[rgba(0,0,0,0.8)]">
      <div className="bg-[rgba(0,0,0,0.9)] text-white 
      grid rounded-2xl grid-cols-[40%_1fr] gap-4 p-[3rem]">
        <Persons currData={currData}/>
        <Payement currData={currData} onSetCurrData={setCurrData}/>
      </div>
    </div>
    // <UsersPage/>
  )
}

export default App
