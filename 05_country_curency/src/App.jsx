import { useState } from 'react'
import useCurrencyInfo from './Hooks/useCurrencyinfo'
import InputBox from './Component/InputBox'
import './App.css'

function App() {
  const [amount, setAmount] = useState();
  const [From, setFrom] = useState("usd");
  const [To, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState();

  // Hook
  const currencyInfo = useCurrencyInfo(From);
  const Options = Object.keys(currencyInfo || {});

  const swap = () => {
    setFrom(To);
    setTo(From);
    setAmount(convertedAmount);
    setConvertedAmount(amount);
  }

  const convert = () => {
    if (currencyInfo && currencyInfo[To]) {
      setConvertedAmount(amount * currencyInfo[To]);
    }
  }

  return (
    <>
      <div
        className='w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat'
      >
        <div className='w-full'>
          <div className='w-full max-w-md mx-auto border border-gray-600 rounded-lg p-5 backdrop:-blur-sm bg-white/30'>
            <form onSubmit={(e) => {
              e.preventDefault();
              convert();
            }}>
              <div className='w-full mb-1 relative'>
                <InputBox
                  label="From"
                  amount={amount}
                  CurrencyOptions={Options}
                  onCurrencyChange={(currency) => setFrom(currency)}
                  selectCurrency={From}
                  onAmountChange={(amount) => setAmount(amount)}
                />

                <button
                  type='button'
                  className='absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 hover:bg-gray-500 active:scale-95 transition-all duration-200 border-white rounded-md bg-blue-600 text-white px-2 py-0.5'
                  onClick={swap}
                >
                  Swap
                </button>
              </div>
              <div className='w-full mt-1 mb-4'>
                <InputBox
                  label="To"
                  amount={convertedAmount}
                  CurrencyOptions={Options}
                  onCurrencyChange={(currency) => setTo(currency)}
                  selectCurrency={To}
                  amountDisabled={true}
                />
              </div>
              <button type='submit' className='w-full bg-blue-600 text-white px-4 py-3 rounded-lg'>
                Convert {From.toUpperCase()} To {To.toUpperCase()}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}

export default App;
