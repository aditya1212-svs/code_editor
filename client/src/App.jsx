import { useState } from 'react'
import { emitEdit, joinRoom } from './socket.js'

function App() {
  const [username, setUsername] = useState('')
  const [room, setRoom] = useState('')
  const [joined, setJoined] = useState(false)
  const [text, setText] = useState('')

  function handleJoin(event) {
    event.preventDefault()

    const joinedUsername = username.trim()
    const joinedRoom = room.trim()
    if (!joinedUsername || !joinedRoom) return

    joinRoom(joinedUsername, joinedRoom, setText)
    setUsername(joinedUsername)
    setRoom(joinedRoom)
    setJoined(true)
  }

  function handleTextChange(event) {
    const nextText = event.target.value
    setText(nextText)
    emitEdit(nextText)
  }

  if (joined) {
    return (
      <textarea
        aria-label="Shared text"
        value={text}
        onChange={handleTextChange}
      />
    )
  }

  return (
    <form onSubmit={handleJoin}>
      <label>
        Username
        <input
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          required
        />
      </label>
      <label>
        Room name
        <input
          value={room}
          onChange={(event) => setRoom(event.target.value)}
          required
        />
      </label>
      <button type="submit">Join</button>
    </form>
  )
}

export default App
