import React, { Suspense, useState } from 'react'
import Controls from './components/Controls'
import MapView from './components/MapView'
import ChartPanel from './components/ChartPanel'
import ErrorBoundary from './components/ErrorBoundary'
import 'leaflet/dist/leaflet.css';

import './index.css'

export default function App() {
  const [minMag, setMinMag] = useState(0)
  const [timeRange, setTimeRange] = useState('day')
  const [center, setCenter] = useState([20,0])
  const [dark, setDark] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className={dark ? 'app dark' : 'app'}>
      <header className='app-header'>
        <div>
          <h1>Earthquake Visualizer Pro</h1>
          <p className='subtitle'>Interactive map, analytics and tools — powered by USGS</p>
        </div>
        <div className='header-controls'>
          <label className='theme-toggle'>
            <input type='checkbox' checked={dark} onChange={e=>setDark(e.target.checked)} /> Dark
          </label>
        </div>
      </header>

      <div className='content'>
        <aside className='sidebar'>
          <ErrorBoundary>
            <Controls
              minMag={minMag}
              setMinMag={setMinMag}
              timeRange={timeRange}
              setTimeRange={setTimeRange}
              setCenter={setCenter}
              setSearchQuery={setSearchQuery}
            />
            <div className='charts'>
              <h3>Analytics</h3>
              <Suspense fallback={<div>Loading charts...</div>}>
                <ChartPanel minMag={minMag} timeRange={timeRange} />
              </Suspense>
            </div>
          </ErrorBoundary>
        </aside>

        <main className='main-area'>
          <ErrorBoundary>
            <Suspense fallback={<div>Loading map...</div>}>
              <MapView minMag={minMag} timeRange={timeRange} center={center} searchQuery={searchQuery} />
            </Suspense>
          </ErrorBoundary>
        </main>
      </div>

      <footer className='app-footer'>Built with React • Leaflet • Recharts • USGS • Demo-ready</footer>
    </div>
  )
}
