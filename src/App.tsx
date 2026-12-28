import { AiConnectProvider, useAiChat } from '@tensorpass/aiconnect-react'
import { client } from './aiconnect'
import { ChatView } from './components/ChatView'
import { Header } from './components/Header'

const SYSTEM =
  'You are TestPilot AI, an assistant for a software engineering recruitment platform. ' +
  'You help engineering candidates and recruiters with software testing: test case design, ' +
  'API testing strategy, Playwright and other test automation. Be concise and practical.'

function Chat() {
  const chat = useAiChat({ system: SYSTEM })
  return (
    <ChatView
      turns={chat.turns}
      busy={chat.busy}
      connected={chat.connected}
      answering={chat.answering}
      error={chat.error}
      send={(question) => void chat.send(question)}
      stop={chat.stop}
      reset={chat.reset}
    />
  )
}

function App() {
  return (
    <AiConnectProvider client={client}>
      <div className="flex h-full flex-col bg-zinc-950">
        <Header />
        <div className="flex-1 overflow-hidden">
          <Chat />
        </div>
      </div>
    </AiConnectProvider>
  )
}

export default App
