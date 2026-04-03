import { useState, useEffect } from 'react'
import { useAccount, useConnect, useDisconnect, useReadContract } from 'wagmi'
import { injected } from 'wagmi/connectors'
import { erc20Abi, formatUnits } from 'viem'

const TREASURY = '0x9bdAB0e3AF3fd3F67290fCA01da09Edf970534FC'

// Fee breakdown
const FEE_INFO = {
  treasury: 0.1,
  liquidity: 0.05,
  gas: '~0.01 DOGE'
}

// Token addresses on Dogechain
const TOKENS = [
  { symbol: 'wDOGE', name: 'Wrapped DOGE', address: '0xB7ddC6414bf4F5515b52D8BdD69973Ae205ff101', decimals: 18 },
  { symbol: 'OMNOM', name: 'Doge Eat Doge', address: '0xe3fca919883950c5cd468156392a6477ff5d18de', decimals: 9 },
]

const LOGOS: Record<string, string> = { wDOGE: '🐕', OMNOM: '🍩' }

const SwapIcon = ({ flipped }: { flipped: boolean }) => (
  <svg 
    className={`w-5 h-5 transition-transform duration-300 ${flipped ? 'rotate-180' : ''}`} 
    fill="none" 
    viewBox="0 0 24 24" 
    stroke="currentColor" 
    strokeWidth={2.5}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
  </svg>
)

const ChevronDownIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
)

const DogechainIcon = () => (
  <svg className="w-4 h-4 inline" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
  </svg>
)

const CloseIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
)

const MaxIcon = () => (
  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 4h16v16H4z" />
  </svg>
)

export default function App() {
  const [fromToken, setFromToken] = useState(TOKENS[0])
  const [toToken, setToToken] = useState(TOKENS[1])
  const [fromAmount, setFromAmount] = useState('')
  const [slippage, setSlippage] = useState('0.5')
  const [showSlippageSettings, setShowSlippageSettings] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [showTokenModal, setShowTokenModal] = useState<string | null>(null)
  const [isSwapPending, setIsSwapPending] = useState(false)
  const [swapError, setSwapError] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)
  const [isFlipped, setIsFlipped] = useState(false)

  const { address, isConnected } = useAccount()
  const { connect: connectWallet } = useConnect()
  const { disconnect } = useDisconnect()

  const { data: fromBalance } = useReadContract({
    address: fromToken.address as `0x${string}`,
    abi: erc20Abi,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
  })

  const { data: toBalance } = useReadContract({
    address: toToken.address as `0x${string}`,
    abi: erc20Abi,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  const logo = (sym: string) => LOGOS[sym] || '?'

  const fromAmountNum = parseFloat(fromAmount) || 0
  const rate = fromAmountNum > 0 ? (fromAmountNum * 1.5).toFixed(4) : '0.0000'
  const minReceived = fromAmountNum > 0 ? (fromAmountNum * (1 - parseFloat(slippage) / 100)).toFixed(4) : '0.0000'
  const priceImpact = fromAmountNum > 0 ? (fromAmountNum > 1000 ? '0.50' : fromAmountNum > 100 ? '0.30' : '0.15') : '0.00'
  const treasuryFee = fromAmountNum > 0 ? (fromAmountNum * FEE_INFO.treasury / 100).toFixed(6) : '0.000000'
  const lpFee = fromAmountNum > 0 ? (fromAmountNum * FEE_INFO.liquidity / 100).toFixed(6) : '0.000000'
  const isSwapDisabled = fromAmountNum <= 0 || isSwapPending

  const setMaxBalance = () => {
    if (fromBalance !== undefined) {
      const maxAmount = formatUnits(fromBalance, fromToken.decimals)
      setFromAmount(maxAmount)
    }
  }

  const switchTokens = () => {
    const temp = fromToken
    setFromToken(toToken)
    setToToken(temp)
    setFromAmount('')
    setIsFlipped(!isFlipped)
  }

  const handleAmountChange = (value: string) => {
    if (value && (parseFloat(value) < 0 || isNaN(parseFloat(value)))) return
    setFromAmount(value)
    setSwapError(null)
  }

  const handleSwap = async () => {
    if (fromAmountNum <= 0) {
      setSwapError('Enter an amount')
      return
    }
    setIsSwapPending(true)
    setSwapError(null)
    try {
      console.log('Swap:', { fromToken, toToken, amount: fromAmountNum, slippage })
      setShowConfirm(false)
      setTimeout(() => {
        setIsSwapPending(false)
        alert('Swap confirmed!')
      }, 2000)
    } catch {
      setSwapError('Swap failed')
      setIsSwapPending(false)
    }
  }

  const handleWalletConnect = () => {
    if (isConnected) {
      disconnect()
    } else {
      connectWallet({ connector: injected() })
    }
  }

  const handleTokenSelect = (token: typeof TOKENS[0]) => {
    if (showTokenModal === 'from') {
      if (token.symbol === toToken.symbol) {
        setToToken(fromToken)
      }
      setFromToken(token)
    } else if (showTokenModal === 'to') {
      if (token.symbol === fromToken.symbol) {
        setFromToken(toToken)
      }
      setToToken(token)
    }
    setShowTokenModal(null)
  }

  const selectToken = (position: 'from' | 'to') => {
    setShowTokenModal(position)
  }

  const formatBalance = (balance: bigint | undefined, decimals: number) => {
    if (balance === undefined) return '---'
    try {
      const formatted = formatUnits(balance, decimals)
      const num = parseFloat(formatted)
      return num.toFixed(4)
    } catch {
      return '0.0000'
    }
  }

  if (!mounted) {
    return (
      <div className="page-container">
        <div className="animated-bg" />
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="text-white/50 animate-pulse">Loading...</div>
      </div>
    )
  }

  return (
    <div className="page-container flex flex-col">
      <div className="animated-bg" />
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <header className="header">
        <h1 className="logo-text flex items-center gap-2">
          <span>OmnomSwap</span>
          <span className="logo-highlight">V2</span>
        </h1>
        <button 
          onClick={handleWalletConnect}
          className="btn-connect text-sm font-medium px-4 py-2"
        >
          {isConnected ? `${address?.slice(0, 6)}...${address?.slice(-4)}` : 'Connect Wallet'}
        </button>
      </header>

      <main className="swap-container">
        <div className="premium-card p-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-medium text-muted">Slippage</span>
            <div className="relative">
              <button 
                onClick={() => setShowSlippageSettings(!showSlippageSettings)}
                className="slippage-trigger text-sm font-medium px-3 py-1.5 rounded-lg"
              >
                {slippage}%
                <ChevronDownIcon />
              </button>
              {showSlippageSettings && (
                <div 
                  className="slippage-dropdown"
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) {
                      setShowSlippageSettings(false)
                    }
                  }}
                >
                  <div className="flex gap-2 mb-2">
                    {['0.1', '0.5', '1.0', '5', '10'].map(val => (
                      <button
                        key={val}
                        onClick={() => { setSlippage(val); setShowSlippageSettings(false); }}
                        className={`slippage-btn flex-1 ${slippage === val ? 'active' : ''}`}
                      >
                        {val}%
                      </button>
                    ))}
                  </div>
                  <div className="relative">
                    <input
                      type="number"
                      value={slippage}
                      onChange={(e) => setSlippage(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          setShowSlippageSettings(false)
                        }
                      }}
                      placeholder="Custom"
                      className="slippage-btn w-full text-center bg-transparent pr-8 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      aria-label="Custom slippage"
                      autoFocus
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 text-sm">%</span>
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="mb-2">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm font-medium text-muted">From</span>
              <span className="text-sm text-muted">
                {isConnected ? `Balance: ${formatBalance(fromBalance, fromToken.decimals)}` : 'Balance: ---'}
              </span>
            </div>
            <div className="token-input p-4">
              <div className="flex justify-between items-start gap-3">
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={fromAmount}
                  onChange={(e) => handleAmountChange(e.target.value)}
                  placeholder="0.0"
                  className="amount-input flex-1 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
                <div className="flex flex-col items-end gap-2">
                  <button onClick={() => selectToken('from')} className="token-selector">
                    <span className="text-lg">{logo(fromToken.symbol)}</span>
                    <span className="text-white font-medium">{fromToken.symbol}</span>
                    <ChevronDownIcon />
                  </button>
                  {isConnected && (
                    <button onClick={setMaxBalance} className="max-btn">
                      <MaxIcon />
                      MAX
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="switch-wrapper">
            <button onClick={switchTokens} className="btn-switch pulse-glow">
              <SwapIcon flipped={isFlipped} />
            </button>
          </div>

          <div className="mb-4">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm font-medium text-muted">To</span>
              <span className="text-sm text-muted">
                {isConnected ? `Balance: ${formatBalance(toBalance, toToken.decimals)}` : 'Balance: ---'}
              </span>
            </div>
            <div className="token-input p-4">
              <div className="flex justify-between items-start gap-3">
                <div className="rate-display flex-1">
                  {rate} <span className="text-white/70">{toToken.symbol}</span>
                </div>
                <button onClick={() => selectToken('to')} className="token-selector">
                  <span className="text-lg">{logo(toToken.symbol)}</span>
                  <span className="text-white font-medium">{toToken.symbol}</span>
                  <ChevronDownIcon />
                </button>
              </div>
            </div>
          </div>

          {swapError && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm p-3 rounded-xl mb-4">
              {swapError}
            </div>
          )}

          {fromAmountNum > 0 && (
            <div className="swap-details p-4 mb-4">
              <div className="space-y-2.5">
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Rate</span>
                  <span className="text-secondary">1 {fromToken.symbol} = {(fromAmountNum * 1.5).toFixed(4)} {toToken.symbol}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Price Impact</span>
                  <span className={parseFloat(priceImpact) > 1 ? 'text-red-400' : 'text-green-400'}>
                    {'<'}{priceImpact}%
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Slippage Tolerance</span>
                  <span className="text-secondary">{slippage}%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Min. Received</span>
                  <span className="text-secondary">{minReceived} {toToken.symbol}</span>
                </div>
                <div className="pt-2 border-t border-white/5">
                  <div className="text-xs text-white/40 mb-2">Fees</div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Treasury (0.1%)</span>
                    <span className="text-secondary">{treasuryFee} {fromToken.symbol}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">LP Provider (0.05%)</span>
                    <span className="text-secondary">{lpFee} {fromToken.symbol}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Est. Gas</span>
                    <span className="text-secondary">{FEE_INFO.gas}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          <button
            onClick={() => setShowConfirm(true)}
            disabled={isSwapDisabled}
            className="btn-primary w-full py-4 text-lg font-semibold"
          >
            {isSwapPending ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Processing...
              </span>
            ) : fromAmountNum <= 0 ? (
              'Enter Amount'
            ) : (
              'Swap'
            )}
          </button>

          <footer className="mt-5 pt-4 border-t border-white/5 text-center">
            <div className="text-xs text-white/30 mb-1">
              <a 
                href={`https://explorer.dogechain.dog/address/${TREASURY}`}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link hover:underline truncate block"
              >
                Treasury: {TREASURY.slice(0, 6)}...{TREASURY.slice(-4)}
              </a>
            </div>
            <div className="text-xs text-purple flex items-center justify-center gap-1 opacity-60">
              <DogechainIcon />
              <span>Powered by Dogechain</span>
            </div>
          </footer>
        </div>
      </main>

      {showTokenModal && (
        <div 
          className="modal-overlay flex items-center justify-center p-4 z-50"
          onClick={() => setShowTokenModal(null)}
        >
          <div 
            className="modal-content p-6 max-w-sm w-full"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-semibold text-white">Select Token</h3>
              <button onClick={() => setShowTokenModal(null)} className="text-white/40 hover:text-white">
                <CloseIcon />
              </button>
            </div>
            <div className="space-y-2">
              {TOKENS.map(token => (
                <button
                  key={token.symbol}
                  onClick={() => handleTokenSelect(token)}
                  className="w-full flex items-center gap-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                >
                  <span className="text-2xl">{logo(token.symbol)}</span>
                  <div className="text-left">
                    <div className="text-white font-medium">{token.symbol}</div>
                    <div className="text-white/40 text-sm">{token.name}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {showConfirm && (
        <div className="modal-overlay flex items-center justify-center p-4 z-50" onClick={() => setShowConfirm(false)}>
          <div className="modal-content p-6 max-w-sm w-full" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-semibold text-white">Confirm Swap</h3>
              <button onClick={() => setShowConfirm(false)} className="text-white/40 hover:text-white text-2xl leading-none">×</button>
            </div>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center p-4 bg-white/5 rounded-xl">
                <span className="text-white/60">From</span>
                <div className="text-right">
                  <div className="text-white font-medium text-lg">{fromAmount} {fromToken.symbol}</div>
                  <div className="text-white/40 text-sm">{fromToken.name}</div>
                </div>
              </div>
              <div className="flex justify-center">
                <div className="bg-purple/20 p-2 rounded-full">
                  <svg className="w-5 h-5 text-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>
              </div>
              <div className="flex justify-between items-center p-4 bg-white/5 rounded-xl">
                <span className="text-white/60">To</span>
                <div className="text-right">
                  <div className="text-white font-medium text-lg">{rate} {toToken.symbol}</div>
                  <div className="text-white/40 text-sm">{toToken.name}</div>
                </div>
              </div>
            </div>
            <div className="swap-details p-4 mb-6">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted">Rate</span>
                  <span className="text-secondary">1 {fromToken.symbol} = {(fromAmountNum * 1.5).toFixed(4)} {toToken.symbol}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Min. Received</span>
                  <span className="text-secondary">{minReceived} {toToken.symbol}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Slippage</span>
                  <span className="text-secondary">{slippage}%</span>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowConfirm(false)} className="flex-1 py-3.5 rounded-xl bg-white/10 text-white font-medium hover:bg-white/15">
                Cancel
              </button>
              <button onClick={handleSwap} className="btn-primary flex-1 py-3.5 font-semibold">
                Confirm Swap
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
