import { io } from 'socket.io-client'

const socket = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:3000', {
  autoConnect: false,
})

let currentRoom = null
let onRemoteEdit = () => {}
let pendingEdit

socket.on('connect', () => {
  if (currentRoom) socket.emit('join', currentRoom)

  if (pendingEdit !== undefined) {
    const text = pendingEdit
    pendingEdit = undefined
    sendEdit(text)
  }
})

socket.on('edit', (message) => {
  if (message?.senderId === socket.id) return

  const text = typeof message === 'string' ? message : message?.text
  if (typeof text === 'string') onRemoteEdit(text)
})

export function joinRoom(username, room, handleRemoteEdit) {
  currentRoom = { username, room }
  onRemoteEdit = handleRemoteEdit

  if (socket.connected) {
    socket.emit('join', currentRoom)
  } else {
    socket.connect()
  }
}

export function emitEdit(text) {
  if (!currentRoom) return
  if (!socket.connected) {
    pendingEdit = text
    return
  }

  sendEdit(text)
}

function sendEdit(text) {
  socket.emit('edit', {
    text,
    ...currentRoom,
    senderId: socket.id,
  })
}
