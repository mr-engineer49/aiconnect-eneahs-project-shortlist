import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import type { ChatTurn } from '@tensorpass/aiconnect-react'

export interface ChatViewProps {
  turns: ChatTurn[]
  busy: boolean
  connected: boolean
  answering: boolean
  error: string | null
  send: (question: string) => void
  stop: () => void
  reset: () => void
}

const SUGGESTIONS = [
  'Generate test cases for a login page',
  'Explain how to test a REST API',
  'Create a Playwright test for user registration',
]

export function ChatView({ turns, busy, connected, answering, error, send, stop, reset }: ChatViewProps) {
  const [question, setQuestion] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [turns, busy])

  const submit = (event?: FormEvent) => {
    event?.preventDefault()
    const text = question.trim()
    if (!text || busy) return
    send(text)
    setQuestion('')
  }

  return (
    <main className="mx-auto flex h-full w-full max-w-3xl flex-col px-4">
      <div className="flex items-center justify-between py-3">
        <h2 className="text-xs font-medium uppercase tracking-wider text-zinc-500">
          Conversation
        </h2>
        {turns.length > 0 && (
          <button
            type="button"
            onClick={reset}
            className="rounded-md px-2 py-1 text-xs text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-200"
          >
            Clear conversation
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto pb-4">
        {turns.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
            <p className="max-w-md text-sm text-zinc-400">
              {connected || answering
                ? 'Ask TestPilot anything about software testing.'
                : 'Connect an AI provider above, or — with a valid site key — ask up to 3 free questions.'}
            </p>
            <div className="grid w-full max-w-lg gap-2 sm:grid-cols-3">
              {SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => send(suggestion)}
                  disabled={busy}
                  className="rounded-lg border border-zinc-800 bg-zinc-900/60 px-3 py-3 text-left text-xs leading-relaxed text-zinc-300 transition-colors hover:border-emerald-500/40 hover:bg-zinc-900 disabled:opacity-50"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            {turns.map((turn, index) => (
              <Turn key={index} turn={turn} />
            ))}
            {busy && (
              <p className="flex items-center gap-2 text-xs text-zinc-500">
                <span className="h-3 w-3 animate-spin rounded-full border-2 border-zinc-600 border-t-emerald-400" />
                Thinking…
              </p>
            )}
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {error && (
        <div className="mb-3 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
          {error}
        </div>
      )}

      <form onSubmit={submit} className="flex gap-2 pb-4">
        <input
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder={connected || answering ? 'Ask a testing question…' : 'Connect an AI provider to chat'}
          disabled={busy && !connected && !answering}
          className="flex-1 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-colors focus:border-emerald-500/50"
        />
        {busy ? (
          <button
            type="button"
            onClick={stop}
            className="rounded-lg border border-zinc-700 px-4 py-2.5 text-sm text-zinc-200 transition-colors hover:bg-zinc-800"
          >
            Stop
          </button>
        ) : (
          <button
            type="submit"
            disabled={!question.trim()}
            className="rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Send
          </button>
        )}
      </form>
    </main>
  )
}

function Turn({ turn }: { turn: ChatTurn }) {
  return (
    <article className="flex flex-col gap-2">
      <div className="self-end rounded-lg rounded-br-sm bg-emerald-500/15 px-3 py-2 text-sm text-emerald-100">
        {turn.question}
      </div>

      {turn.tools.length > 0 && (
        <div className="flex flex-col gap-1">
          {turn.tools.map(({ call, result, visible }) =>
            visible === false ? null : (
              <pre
                key={call.id}
                className="overflow-x-auto rounded-md bg-zinc-900 px-3 py-1.5 font-mono text-[11px] text-zinc-500"
              >
                {call.name}({JSON.stringify(call.arguments)}) → {result ?? '…'}
              </pre>
            ),
          )}
        </div>
      )}

      <div className="rounded-lg rounded-tl-sm border border-zinc-800 bg-zinc-900/60 px-3 py-2.5">
        {turn.answer ? (
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-zinc-200">{turn.answer}</p>
        ) : turn.failed ? null : (
          <p className="text-xs text-zinc-500">No answer yet.</p>
        )}
        {turn.stopped && <p className="mt-1 text-xs italic text-zinc-500">Stopped.</p>}
        {turn.failed && !turn.answer && (
          <p className="mt-1 text-xs text-red-400">This answer failed.</p>
        )}
      </div>
    </article>
  )
}
