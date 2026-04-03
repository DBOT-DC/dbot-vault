import { createRoot } from 'react-dom/client'
import { WagmiProvider, createConfig, http } from 'wagmi'
import { defineChain } from 'viem'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import ErrorBoundary from './components/ErrorBoundary'
import App from './App'
import './index.css'

// Define Dogechain manually (NOT exported from wagmi/chains)
export const dogechain = defineChain({
  id: 2000,
  name: 'Dogechain',
  nativeCurrency: {
    decimals: 18,
    name: 'Dogecoin',
    symbol: 'DOGE',
  },
  rpcUrls: {
    default: {
      http: ['https://rpc.dogechain.dog'],
    },
  },
  blockExplorers: {
    etherscan: {
      name: 'Dogechain Explorer',
      url: 'https://explorer.dogechain.dog',
    },
    default: {
      name: 'Dogechain Explorer',
      url: 'https://explorer.dogechain.dog',
    },
  },
})

const wagmiConfig = createConfig({
  chains: [dogechain],
  transports: {
    [dogechain.id]: http('https://rpc.dogechain.dog'),
  },
})

const queryClient = new QueryClient()

createRoot(document.getElementById('root')!).render(
  <WagmiProvider config={wagmiConfig}>
    <QueryClientProvider client={queryClient}>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </QueryClientProvider>
  </WagmiProvider>
)
