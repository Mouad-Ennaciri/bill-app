import { useState } from "react";
function Payement({currData,onSetCurrData}) {
  const [currPayer, setCurrPayer] = useState("Khalid");
  const [totalPrice,setTotalPrice]=useState('');
  const [myBill,setMyBill]=useState('');
  const [friendBill,setFriendBill]=useState('');
  function resetBill(){
    setTotalPrice('');
    setMyBill('');
    setFriendBill('');
  }

  function newDebt(){
    const newData=currData.map(dt=>dt.names===currPayer?{...dt,debt:Number(dt.debt+myBill)}:dt);
    onSetCurrData(newData);
  }
  return (
    <form  onSubmit={(e)=>{
      e.preventDefault();
      newDebt();
      resetBill();
      }} 
      data-cy="form" className="p-[2rem] bg-[rgba(146,146,146,0.2)] flex flex-col gap-y-[3rem] rounded-2xl">

      <MyBill myBill={myBill}  onSetMyBill={setMyBill} onSetFriendBill={setFriendBill} totalPrice={totalPrice}/>
      <HisBill friendBill={friendBill} onSetFriendBill={setFriendBill} totalPrice={totalPrice} currPayer={currPayer} onSetMyBill={setMyBill}/>
      <TotalPayement totalPrice={totalPrice} onSetTotalPrice={setTotalPrice}/>
      <SelectedOne onResetBill={resetBill} currData={currData} currPayer={currPayer} onSetCurrPayer={setCurrPayer} >
        <ConfirmBtn />
      </SelectedOne>
    </form>
  );
}

// My bill

function MyBill({totalPrice,myBill,onSetMyBill,onSetFriendBill}) {
  function myPayement(e){
    const val=+e.target.value;
    onSetMyBill(()=>val>totalPrice?totalPrice:val);
    onSetFriendBill(()=>totalPrice-(val)<0?0:totalPrice-(val))
  }
  return (
    <>
      <div className="grid grid-cols-[1fr_1fr_1fr] gap-x-[2rem] w-full">
        <span>Me</span>
        <input data-cy='me'
        onChange={myPayement}
          disabled={totalPrice?false:true}
          value={myBill}
          placeholder="paying"
          className="w-[100px]  bg-black p-[4px_10px]"
        />
        <span>DH</span>
      </div>
    </>
  );
}

//Friend Bill

function HisBill({totalPrice,currPayer,friendBill,onSetMyBill,onSetFriendBill}) {
   function friendPayement(e){
    const val=+e.target.value;
        onSetFriendBill(()=>val>totalPrice?totalPrice:val);
    onSetMyBill(()=>totalPrice-(val)<0?0:totalPrice-(val))
  }
  return (
    <>
      <div className="grid grid-cols-[1fr_1fr_1fr] gap-x-[2rem] w-full">
        <span>{currPayer}</span>
        <input data-cy='friend'
        onChange={friendPayement}
          disabled={totalPrice?false:true}
          value={friendBill}
          placeholder="paying"
          className="w-[100px]  bg-black p-[4px_10px]"
        />
        <span>DH</span>
      </div>
    </>
  );
}

// Total

function TotalPayement({totalPrice,onSetTotalPrice}) {
  return (
    <div className="grid grid-cols-[1fr_1fr_1fr] gap-x-[2rem] w-full">
      <span>TOTAL</span>
      <input data-cy='total' value={totalPrice}
        placeholder="Total price"
        className="w-[100px] bg-black p-[4px_10px]"
        onChange={(e)=>onSetTotalPrice(+e.target.value)}
      />
      <span>DH</span>
    </div>
  );
}

function SelectedOne({ onSetCurrPayer,currData,onResetBill,children }) {
  function changed(e){
    onSetCurrPayer(e.target.value);
    onResetBill();
  }
  return (
    <div className="flex gap-x-4">
      <select
        data-cy='select'
        className="text-white w-[70%] p-[6px] bg-[black] "
        onChange={changed}
      >
        {currData.map(
          (prsn) =>
            prsn.names !== "Mouad 👤" && (
              <option value={prsn.names}>{prsn.names}</option>
            )
        )}
      </select>
      {children}
    </div>
  );
}

function ConfirmBtn(){
  return <button  className="p-3 bg-[#000043] rounded-[5px] font-bold text-[12px] hover:bg-[#00007e] cursor-pointer transition duration-200">CONFIRM</button>
}
export default Payement;
