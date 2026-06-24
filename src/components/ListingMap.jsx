import React, { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';

import 'mapbox-gl/dist/mapbox-gl.css';

const ListingMap = ({ coordinates, location }) => {
    const mapContainer = useRef(null);
    const map = useRef(null);

    // Use the environment variable for security and correctness
    const token = import.meta.env.VITE_MAP_TOKEN;

    useEffect(() => {
        // If no token is provided, we can't render the map tiles.
        if (!token) {
            console.error("Mapbox token is missing!");
            return;
        }

        mapboxgl.accessToken = token;

        if (map.current) return; // initialize map only once

        // Check if coordinates exist
        const [lng, lat] = coordinates || [77.2090, 28.6139]; // Default New Delhi

        map.current = new mapboxgl.Map({
            container: mapContainer.current,
            style: 'mapbox://styles/mapbox/streets-v11', // Try v11 if v12 has issues, or sticky logic
            center: [lng, lat],
            zoom: 9
        });

        new mapboxgl.Marker({ color: 'red' })
            .setLngLat([lng, lat])
            .setPopup(new mapboxgl.Popup({ offset: 25 }).setHTML(
                `<h4>${location}</h4><p>Exact location provided after booking</p>`
            ))
            .addTo(map.current);

    }, [coordinates, location, token]);

    if (!token) {
        return (
            <div style={{ marginTop: '24px', padding: '20px', background: '#f8d7da', color: '#721c24', borderRadius: '8px' }}>
                Map cannot be loaded: Missing Mapbox Token.
            </div>
        )
    }

    return (
        <div style={{ marginTop: '24px' }}>
            <h3>Where you'll be</h3>
            <div ref={mapContainer} className="map-container" style={{ height: '400px', width: '100%', borderRadius: '12px', marginTop: '16px' }} />
        </div>
    );
};

export default ListingMap;
