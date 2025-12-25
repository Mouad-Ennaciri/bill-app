function Persons({currData}) {
  return (
    <div data-cy="all-elements" className="p-[2rem] bg-[rgba(146,146,146,0.2)] flex flex-col justify-between rounded-2xl">
      {currData.map(prsn=><EachPerson names={prsn.names} debt={prsn.debt}/>)}
    </div>
  );
}
function EachPerson({names,debt}){
  return <div data-cy="all-elements"  className=" flex justify-between flex-col">
    <div className="w-full flex justify-between">
    <span data-cy='name-sub'>{names}</span>
    <span data-cy='debt-sub'>{debt>0?-debt:debt}</span>
    </div>
    {debt>0?<p className="text-red-800">Mouad owns you {debt} DH</p>:''}
  </div>
}
export default Persons