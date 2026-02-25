import { useState } from "react";
import Room from "../room/Room";
import styles from './rooms.module.css'

export default function Rooms() {

    const [lightsOn, setLightsOn] = useState(0)

    function updateLightsOn(isLighted : boolean){
        setLightsOn((prevState) => (isLighted ? prevState + 1 : prevState - 1))
    }

    //Typer une fonction créée
    // const returnHelloMate : () => string = () => {
    //     return "Hello Mate"
    // }

    const rooms = ['Salon', 'Cuisine', 'Chambre', 'Salle de bain'];

    return (
    <div>
        <h1>Gestion des pièces</h1>

        <div className={styles.house}>
        {rooms.map((room) => (
            <Room
                room={room}
                key={room}
                updateLightsOn={updateLightsOn}
            />
        ))}
        </div>
        <p>Nombre de pièces allumés : {lightsOn}</p>
    </div>
    );
}