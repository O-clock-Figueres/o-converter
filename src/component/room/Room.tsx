import { useState } from 'react'
import styles from './room.module.css'

export default function Room({room, updateLightsOn} : {room : string, updateLightsOn : (isLighted : boolean) => void}) {

    //Création d'un etat local afin de définir l'allumage de la pièce
    const [isOn, setIsOn] = useState(false)

    //Création d'une fonction pour allumer la piece +
    // Envoyer un signal à la maison pour informer de la pièce allumée
    function handleLightClick() {
        const newState = !isOn
        setIsOn(newState)
        updateLightsOn(newState)
    }

    return  <div className={`${styles.room} ${isOn ? styles.on : styles.off}`}>
        <h2>{room}</h2>
        <p>État : {isOn ? 'Allumé' : 'Éteint'}</p>
        <button onClick={handleLightClick} className={styles.button}>{isOn ? 'Éteindre' : 'Allumer'}</button>
    </div>
}