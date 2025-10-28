import React, { useState } from 'react'
import debounce from 'lodash.debounce'

export default function Controls({ minMag, setMinMag, timeRange, setTimeRange, setCenter, setSearchQuery }){
  const [localQuery, setLocalQuery] = useState('')

  const doSearch = debounce(async (q)=>{
    if(!q) return setSearchQuery('')
    try{
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(q)}`)
      const data = await res.json()
      if(data && data.length) {
        const { lat, lon } = data[0]
        setCenter([parseFloat(lat), parseFloat(lon)])
        setSearchQuery(q)
      } else {
        setSearchQuery('')
      }
    }catch(e){ setSearchQuery('') }
  }, 700)

  const onSearchChange = (e)=>{
    setLocalQuery(e.target.value)
    doSearch(e.target.value)
  }

  return (
    <div className='controls'>
      <label>
        Time range:
        <select value={timeRange} onChange={e=>setTimeRange(e.target.value)}>
          <option value='hour'>Last hour</option>
          <option value='day'>Last day</option>
          <option value='week'>Last week</option>
          <option value='month'>Last month</option>
        </select>
      </label>

      <label>
        Minimum magnitude: <strong>{minMag}</strong>
        <input type='range' min='0' max='8' step='0.1' value={minMag} onChange={e=>setMinMag(Number(e.target.value))} />
      </label>

      <label>
        Search place:
        <input placeholder='Search city or place' value={localQuery} onChange={onSearchChange} />
      </label>

      <details style={{marginTop:12}}>
        <summary>Advanced</summary>
        <p>Clustering, analytics and timeline options are enabled in Pro version.</p>
      </details>
    </div>
  )
}
