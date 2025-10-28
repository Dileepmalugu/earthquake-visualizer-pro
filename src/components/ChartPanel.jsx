import React from 'react'
import useEarthquakes from '../hooks/useEarthquakes'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

export default function ChartPanel({ minMag=0, timeRange='day' }){
  const { data: quakes, isLoading } = useEarthquakes(timeRange)
  if(isLoading) return <div>Loading analytics...</div>

  // build magnitude buckets
  const buckets = [0,1,2,3,4,5,6,7,8].map((b,i)=>({ name: `${b}-${b+1}`, count: 0 }))
  quakes.forEach(q=>{
    const m = Math.floor(q.properties.mag||0)
    const idx = Math.max(0, Math.min(8, m))
    buckets[idx].count += 1
  })

  return (
    <div style={{height:200}}>
      <ResponsiveContainer width='100%' height='100%'>
        <BarChart data={buckets}>
          <XAxis dataKey='name' />
          <YAxis />
          <Tooltip />
          <Bar dataKey='count' />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
