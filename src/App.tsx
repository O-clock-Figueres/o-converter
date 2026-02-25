import { useState } from 'react';
import './App.css';
import Footer from './component/footer/Footer';
import Currency from './component/currency/Currency';
import currencies from './data/currencies';
import Rooms from './component/rooms/Rooms';

export default function App() {
	// J'utilise le hook useState, pour stocker l'etat de la monnaie séléctionnée
	const [currentCurrency, setCurrentCurrency] = useState(currencies[0])

	return (
		<div className="app">
			<header className="header">
				<h1 className="header__title">Converter</h1>
				<div className="header__value">1 euro</div>
			</header>

			<ul className="currencies">
				{currencies.map((currency) => <Currency 
					key = {currency.description}
					currency={currency}
					currentCurrency={currentCurrency}
					setCurrentCurrency={setCurrentCurrency}
				/>)
				}
			</ul>

			{/* exo Domotique */}
			<Rooms/>

			<Footer 
				currentCurrency={currentCurrency}
			/>

		</div>
	);
}
