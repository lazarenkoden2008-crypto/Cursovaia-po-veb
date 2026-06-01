import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Исправление путей дефолтных иконок маркеров Leaflet в React сборках
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

export default function Map({ onSelectPoint }) {
  const points = [
    { id: 'point_center', coords: [55.751244, 37.618423], title: "Центральный склад", address: "ул. Ленина, д. 10" },
    { id: 'point_north', coords: [55.795244, 37.608423], title: "Северный филиал", address: "пр. Мира, д. 45" },
    { id: 'point_south', coords: [55.701244, 37.628423], title: "Южный пункт", address: "ул. Гагарина, д. 89" }
  ];

  return (
    <MapContainer center={[55.751244, 37.618423]} zoom={10} scrollWheelZoom={false}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {points.map((p) => (
        <Marker key={p.id} position={p.coords}>
          <Popup>
            <div className="p-1">
              <h6 className="fw-bold mb-1">{p.title}</h6>
              <p className="small mb-2">{p.address}</p>
              <button 
                type="button" 
                className="btn btn-xs btn-primary btn-sm"
                onClick={() => onSelectPoint(p.id)}
              >
                Выбрать этот пункт
              </button>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}