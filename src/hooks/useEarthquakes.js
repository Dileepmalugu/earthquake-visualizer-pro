import useSWR from 'swr'

const FEEDS = {
  hour: 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_hour.geojson',
  day: 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson',
  week: 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_week.geojson',
  month: 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_month.geojson',
}

const fetcher = (url)=> fetch(url).then(r=>r.json())

export default function useEarthquakes(range='day'){
  const url = FEEDS[range] || FEEDS.day
  const { data, error } = useSWR(url, fetcher, { refreshInterval: 60000 })
  return {
    data: data?.features || [],
    isLoading: !error && !data,
    isError: error
  }
}
