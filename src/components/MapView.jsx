import React, { useMemo } from 'react'
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet'
import MarkerClusterGroup from 'react-leaflet-cluster'
import useEarthquakes from '../hooks/useEarthquakes'

function Recenter({ center }){
  const map = useMap()
  if(center) map.setView(center, 5)
  return null
}

export default function MapView({ minMag=0, timeRange='day', center=[20,0], searchQuery='' }){
  const { data: quakes, isLoading } = useEarthquakes(timeRange)
  const filtered = useMemo(()=> quakes.filter(q=> (q.properties.mag||0) >= minMag), [quakes, minMag])

  if(isLoading) return <div style={{padding:20}}>Loading earthquakes...</div>

  return (
    <div className='map-wrap'>
      <MapContainer center={center} zoom={2} style={{height:'100%'}}>
        <TileLayer url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png' attribution='© OpenStreetMap contributors' />
        {searchQuery && <Recenter center={center} />}
        <MarkerClusterGroup>
          {filtered.map(q=> {
            const [lng, lat, depth] = q.geometry.coordinates
            const mag = q.properties.mag || 0
            const radius = Math.max(4, mag * 3)
            const color = mag >= 6 ? '#b91c1c' : mag >=4 ? '#f59e0b' : '#16a34a'
            return (
              <CircleMarker key={q.id} center={[lat,lng]} radius={radius} pathOptions={{color, fillOpacity:0.7}}>
                <Popup>
                  <div style={{minWidth:220}}>
                    <strong>{q.properties.place}</strong>
                    <div>Magnitude: {mag}</div>
                    <div>Depth: {depth} km</div>
                    <div>Time: {new Date(q.properties.time).toLocaleString()}</div>
                    <a href={q.properties.url} target='_blank' rel='noreferrer'>USGS details</a>
                  </div>
                </Popup>
              </CircleMarker>
            )
          })}
        </MarkerClusterGroup>
      </MapContainer>
    </div>
  )
}
