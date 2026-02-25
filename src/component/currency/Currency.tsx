import { useState } from "react"
import { ICurrency } from "../../data/currencies"

export default function Currency({currentCurrency, currency, setCurrentCurrency} : {currentCurrency : ICurrency, currency : ICurrency, setCurrentCurrency : (currency : ICurrency) => void}) {
    
    const [isRateDisplayed, setIsRateDisplayed] = useState(false)

    //Je crée une fonction afin de séléctionner la monnaie voulue au click
	function handleCurrencyClick(currency : ICurrency) {
		setCurrentCurrency(currency)
	}
    function toggleRateDisplay() {
        setIsRateDisplayed(oldRate => !oldRate)
    }
    const fixedRate = currency.rate.toFixed(2)

    return <li key={currency.code} className={`currency ${currency === currentCurrency && 'selected'}`}>
        <button onClick={() => handleCurrencyClick(currency)} type="button" className={`currency__button`}>
            {currency.description} rate : {isRateDisplayed && fixedRate}
        </button>
        <button onClick={toggleRateDisplay}>
            {isRateDisplayed ? "Hide rate" : "Show rate"}
        </button>
    </li>
}