import { useState } from 'react'
import { ChatInput } from './components/ChatInput'
import ChatMessages from './components/ChatMessages'
import './App.css'






function App() {
  const [chatMessages, setChatMessages] = useState([])
  // Array Destructuring
  // const [chatMessages, setChatMessages] = array
  // const chatMessages = array[0]
  // For Updating the data (Updater FUnction)
  // const setChatMessages = array[1]


  return(
    <div className="app-container">
      <ChatMessages 
        chatMessages= {chatMessages}
      />
      <ChatInput
        chatMessages = {chatMessages}
        setChatMessages = {setChatMessages}
      />
    </div>
  )
}

export default App
