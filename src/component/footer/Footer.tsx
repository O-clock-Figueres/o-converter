import { useState } from 'react';
import { ICurrency } from '../../data/currencies';


export default function Footer({currentCurrency} : {currentCurrency : ICurrency}) {

    //Je crée un état pour stocker si la monnaie est arrondie ou non
	const [isRounded, setIsRounded] = useState(false)

    //Je crée une fonction afin d'arrondir / désarrondir le rate de la devise
	function roundCurrencyRate() {
		setIsRounded(!isRounded)
	}

    return 	<footer className="result">
        <div className="result__amount">{isRounded ? currentCurrency.rate.toFixed(2) : currentCurrency.rate}</div>
        <div className="result__currency">{currentCurrency.description}</div>
        <button onClick={roundCurrencyRate} className='result__button'>{isRounded ? 'Raw' : 'Round'}</button>
    </footer>
}