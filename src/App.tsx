import {useState} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import GoogleMaps from "./GoogleMaps.tsx";
import './App.css'

function App() {
    const [count, setCount] = useState(0)
    const [address, setAddress] = useState('');
    const [isValid, setIsValid] = useState(false);
    function handlePlaceChange(address: string) {
        console.log(address);
        setAddress(address);
        setIsValid(true);
    }

    function handleInputChange(address: string) {
        console.log(address);
        setAddress(address);
        setIsValid(false);
    }

    return (
        <>
            {isValid && <h1 style={{color: 'green'}}>Address is {address}</h1>}
            <label>Enter a location</label>
            <GoogleMaps onInputChange={handleInputChange} onPlaceChanged={handlePlaceChange} value={address}/>
        </>
    )
}

export default App
