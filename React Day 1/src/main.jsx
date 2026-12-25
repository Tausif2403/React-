
import { createRoot } from 'react-dom/client'
import { GiveUIElements, GiveDirection } from './GiveUiElement'

//  the name can be anything 
// import xys from './GiverUiElement'

// import App from './App.jsx'

function printOnConsole() {
  console.log('I am printing something')
  return "tauisf"
}

function returnPrintSomeNumbers(num1, num2, operator) {
  return `${num1} ${operator} ${num2}`
}

const namesArr = ['Tausif', 'Asif']
const obj = {
  employee: 'tausif',
  employeeId: '420',
}



createRoot(document.getElementById('root')).render(
  <>
    <div>i am a simple div</div>
    {returnPrintSomeNumbers(3, 4, '+')}

    <div>

      {/* Components */}
      <GiveUIElements number={10} name={'Tausif'} age={10}  namesArr={namesArr} obj={obj}/>
      <GiveUIElements number={100} name={'Tausif'} age={10}  namesArr={namesArr} obj={obj}/>
      {/* // {giveUIElements(20)}
      // {giveUIElements(20)}
      // {giveUIElements(20)} */}

      <button>{returnPrintSomeNumbers(3, 4, '+')}</button>
      <button>{returnPrintSomeNumbers(3, 4, '-')}</button>
      <button>{returnPrintSomeNumbers(3, 4, '*')}</button>
    </div>
  </>
)
