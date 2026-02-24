import { useState } from 'react';
import './App.css';
import currencies, { ICurrency } from './data/currencies'

export default function App() {
	// J'utilise le hook useState, pour stocker l'etat de la monnaie séléctionnée
	const [currentCurency, setCurrentCurency] = useState(currencies[0])
	//Je crée un état pour stocker si la monnaie est arrondie ou non
	const [isRounded, setIsRounded] = useState(false)

	//Je crée une fonction afin de séléctionner la monnaie voulue au click
	function handleCurrencyClick(currency : ICurrency) {
		setCurrentCurency(currency)
	}

	//Je crée une fonction afin d'arrondir / désarrondir le rate de la devise
	function roundCurrencyRate() {
		setIsRounded(!isRounded)
	}

	return (
		<div className="app">
			<header className="header">
				<h1 className="header__title">Converter</h1>
				<div className="header__value">1 euro</div>
			</header>

			<ul className="currencies">
				{currencies.map((currency) => <li key={currency.code} className={`currency ${currency === currentCurency && 'selected'}`}>
					<button onClick={() => handleCurrencyClick(currency)} type="button" className={`currency__button`}>
						{currency.description}
					</button>
				</li>)
				}
			</ul>

			<footer className="result">
				<div className="result__amount">{isRounded ? currentCurency.rate.toFixed(2) : currentCurency.rate}</div>
				<div className="result__currency">{currentCurency.description}</div>
				<button onClick={roundCurrencyRate} className='result__button'>{isRounded ? 'Raw' : 'Round'}</button>
			</footer>
		</div>
	);
}
