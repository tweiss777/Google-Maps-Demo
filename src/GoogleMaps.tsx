import {  Autocomplete, useJsApiLoader } from '@react-google-maps/api'
import { useState } from "react";

interface IProps{
    onPlaceChanged: (address: string) => void;
    onInputChange: (address: string) => void;
    value: string;
}

export default function GoogleMaps(props: IProps) {
    const [autocomplete, setAutocomplete] = useState<google.maps.places.Autocomplete | null>(null);
    const { isLoaded } = useJsApiLoader({
        id: 'google-map-script',
        googleMapsApiKey: import.meta.env.VITE_GOOGLE_PLACES_API,
        libraries: ['places'],
    })
    function onPlaceChanged() {
        if (autocomplete) {
            const place = autocomplete.getPlace();
            if(place.geometry && place.formatted_address){
                const placeName = place.name || place.formatted_address;
                if (placeName) {
                    const address = place.formatted_address;
                    console.log(address);
                    if(address){
                        props.onPlaceChanged(address as string);
                    }
                }
            }
        }
    }


    function onLoad(autocomplete: google.maps.places.Autocomplete){
        setAutocomplete(autocomplete)
        autocomplete.setComponentRestrictions({country: ['us','ca']})
    }

    return (
        (isLoaded && <div>
                <Autocomplete
                    onLoad={onLoad}
                    onPlaceChanged={onPlaceChanged}
                >
                    { /* use custom component*/ }
                    <input
                        type="text"
                        value={props.value}
                        onChange={(e) => props.onInputChange(e.target.value)}
                        placeholder="Search for a location"
                        style={{
                            width: '100%',
                            height: '40px',
                            marginBottom: '10px',
                            padding: '0 8px',
                        }}
                    />
                </Autocomplete>
            </div>)
    );
}