import { useState } from 'react'
import RoutineMonitor from './pages/routine_monitor'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <RoutineMonitor />
    </>
  )
}

export default App
