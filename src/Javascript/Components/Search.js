import React from 'react'
import Script from 'react-load-script'

export default function Search({ query, useRef, handleScriptLoad }) {
    React.useEffect(() => {
        if (useRef.current) useRef.current.value = query
    }, [query, useRef])
    return (
        <div>
            <Script url={`https://maps.googleapis.com/maps/api/js?key=${process.env.REACT_APP_GOOGLE_MAPS_API_KEY}&libraries=places`} onLoad={handleScriptLoad} />
            <input id="autocomplete" ref={useRef} defaultValue={query}
                placeholder="Search for a city" aria-label="Search for a city"
                style={{ margin: '0 auto', minWidth: 500, float: 'left' }} />
        </div>
    )
}
