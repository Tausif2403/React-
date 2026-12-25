// Named export 
export function GiveUIElements({number, randomValue, namesArr}){
  const {employee, employeeId} = obj;
  // console.log(obj)
  // if(obj.nameDuplicator){
  //   console.log(obj.namesArr)
  // }

//   function randomNameDisplayer(namesArr){
//   const minValue = 0;
//   const maxValue = namesArr.length -1;
//   const randomIndex = Math.floor(Math.random()* (maxValue + 1))
//   return namesArr[randomIndex]
// }
  return (
    <p id="code" className="text-lg font mono ab-6">
      #74365, I am a Pragraph {20 + 30 + 40 + number} 
      {/* {randomNameDisplayer(namesArr)} */}
      {randomValue}
    </p>
  )
}

export function GiveDirection() {
  
}

// Default Export 
export default function random() {

}
