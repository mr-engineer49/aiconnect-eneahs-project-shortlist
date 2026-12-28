import { ConnectButton, useAiConnect } from '@tensorpass/aiconnect-react'

export function Header() {
  const { state, client } = useAiConnect()

  return (
    <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-500/15 font-mono text-sm font-bold text-emerald-400">
            TP
          </span>
          <div className="leading-tight">
            <h1 className="text-sm font-semibold text-zinc-100">TestPilot AI</h1>
            <p className="text-[11px] text-zinc-500">AI Connect demo</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <ConnectionStatus />
          {state.status !== 'connected' && <ConnectButton />}
          {state.status === 'connected' && (
            <button
              type="button"
              onClick={() => client.disconnect()}
              className="rounded-md border border-zinc-700 px-2.5 py-1 text-xs text-zinc-300 transition-colors hover:bg-zinc-800"
            >
              Disconnect
            </button>
          )}
        </div>
      </div>
    </header>
  )
}

function ConnectionStatus() {
  const { state } = useAiConnect()

  const label = (() => {
    switch (state.status) {
      case 'connected':
        return `Connected · ${state.providerName}${state.model ? ` (${state.model})` : ''}`
      case 'connecting':
      case 'signingIn':
        return 'Connecting…'
      case 'checking':
        return 'Checking…'
      case 'error':
        return 'Connection error'
      case 'noWallet':
      case 'disconnected':
        return 'Not connected'
      default:
        return 'Unknown'
    }
  })()

  const dot =
    state.status === 'connected'
      ? 'bg-emerald-400'
      : state.status === 'error'
        ? 'bg-red-400'
        : state.status === 'connecting' || state.status === 'signingIn' || state.status === 'checking'
          ? 'bg-amber-400 animate-pulse'
          : 'bg-zinc-600'

  return (
    <span className="hidden items-center gap-1.5 text-xs text-zinc-400 sm:flex">
      <span className={`h-2 w-2 rounded-full ${dot}`} />
      {label}
    </span>
  )
}
