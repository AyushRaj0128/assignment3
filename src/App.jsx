import React, { useState, useEffect } from 'react'

function formatTime(date) {
  const pad = (n) => String(n).padStart(2, '0')
  return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
}

export default function App() {
  const [time, setTime] = useState(formatTime(new Date()))

  useEffect(() => {
    const id = setInterval(() => {
      setTime(formatTime(new Date()))
    }, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="container">
      <h1>Current Time</h1>
      <div className="clock">{time}</div>
    </div>
  )
}
