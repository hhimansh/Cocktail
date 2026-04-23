import { useState } from 'react'
import HomeScreen from './components/HomeScreen.jsx'
import DetailScreen from './components/DetailScreen.jsx'

export default function App() {
  const [selectedId, setSelectedId] = useState(null)

  return selectedId
    ? <DetailScreen id={selectedId} onBack={() => setSelectedId(null)} />
    : <HomeScreen onSelect={setSelectedId} />
}
