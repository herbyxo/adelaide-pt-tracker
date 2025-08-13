import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

export default function App() {
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    fetch('http://localhost:4000/api/vehicles')
      .then(r => r.json())
      .then(setVehicles)
      .catch(console.error);
  }, []);

  return (
    <div style={{ height: '100vh', width: '100%' }}>
      <h1 style={{ color: 'white', textAlign: 'center', margin: 0, padding: '1rem', background: '#222' }}>
        Adelaide Transport System
      </h1>
      <MapContainer center={[-34.9285, 138.6007]} zoom={12} style={{ height: 'calc(100% - 64px)', width: '100%' }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {vehicles.map(v => (
          <Marker key={v.id} position={[v.lat, v.lng]}>
            <Popup>Route: {v.route}</Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
