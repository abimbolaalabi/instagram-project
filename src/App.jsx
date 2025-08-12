import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Instagram_landing_page from './Pages/Instagram_landing_page'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
         <Instagram_landing_page/>
        </div>
    </>
  )
}

export default App
