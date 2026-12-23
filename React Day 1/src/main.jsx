
import { createRoot } from 'react-dom/client'
import { GiveUIElements } from './GiveUiElement'
// import App from './App.jsx'

function printOnConsole() {
  console.log('I am printing something')
  return "tauisf"
}

function returnPrintSomeNumbers(num1, num2, operator) {
  return `${num1} ${operator} ${num2}`
}



createRoot(document.getElementById('root')).render(
  <>
    <div>i am a simple div</div>
    {returnPrintSomeNumbers(3, 4, '+')}

    <div>

      {/* Components */}
      <GiveUIElements number={10} />
      <GiveUIElements number={100} />
      {/* // {giveUIElements(20)}
      // {giveUIElements(20)}
      // {giveUIElements(20)} */}

      <button>{returnPrintSomeNumbers(3, 4, '+')}</button>
      <button>{returnPrintSomeNumbers(3, 4, '-')}</button>
      <button>{returnPrintSomeNumbers(3, 4, '*')}</button>
    </div>
  </>
)
