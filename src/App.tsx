import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'sonner'

function Home() {
  return (
    <div style={{ fontFamily: 'sans-serif', padding: '2rem' }}>
      <h1>Welcome</h1>
      <p>Your vibrant landing page is ready.</p>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Toaster />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  )
}
