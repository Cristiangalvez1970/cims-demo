import L from 'leaflet'
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import type { Penal } from '@/lib/api'

// Fix Leaflet default icon paths for Vite
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'

delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
})

interface PenalesMapProps {
  penales: Penal[]
  onSelect: (p: Penal) => void
}

export function PenalesMap({ penales, onSelect }: PenalesMapProps) {
  return (
    <MapContainer
      center={[-33.45, -70.65]}
      zoom={6}
      style={{ height: '520px', width: '100%', borderRadius: '8px' }}
      scrollWheelZoom
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="© OpenStreetMap contributors"
      />
      {penales.map((penal) => {
        const color = (penal.alertasActivas ?? 0) > 0 ? '#dc2626' : '#185FA5'
        return (
          <CircleMarker
            key={penal.id}
            center={[penal.lat, penal.lng]}
            radius={10}
            color={color}
            fillColor={color}
            fillOpacity={0.8}
            weight={2}
            eventHandlers={{ click: () => onSelect(penal) }}
          >
            <Popup>
              <div style={{ minWidth: 180, fontSize: 12 }}>
                <strong>{penal.nombre}</strong>
                <div style={{ color: '#6b7280', fontSize: 11 }}>{penal.region}</div>
                <div
                  style={{
                    marginTop: 6,
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 4,
                  }}
                >
                  <span style={{ color: '#dc2626' }}>{penal.negra} negra</span>
                  <span style={{ color: '#d97706' }}>{penal.gris} gris</span>
                  <span style={{ color: '#16a34a' }}>{penal.blanca} blanca</span>
                  <span style={{ color: '#185FA5' }}>{penal.cobertura}% cob.</span>
                </div>
                {(penal.alertasActivas ?? 0) > 0 && (
                  <div
                    style={{
                      color: '#dc2626',
                      marginTop: 4,
                      fontSize: 11,
                      fontWeight: 600,
                    }}
                  >
                    ⚠ {penal.alertasActivas} alerta(s) activa(s)
                  </div>
                )}
              </div>
            </Popup>
          </CircleMarker>
        )
      })}
    </MapContainer>
  )
}
