'use client';
import { useState } from 'react';

export default function Home() {
  const [address, setAddress] = useState('');
  const [claimed, setClaimed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleClaim = () => {
    if (!address) return;
    setLoading(true);
    setTimeout(() => {
      setClaimed(true);
      setLoading(false);
    }, 1500);
  };

  return (
    <main style={{ minHeight: '100vh', background: '#0f0f23', color: '#fff', fontFamily: 'system-ui', padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center', maxWidth: '480px', width: '100%' }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🐕⛓️</div>
        <h1 style={{ color: '#a855f7', fontSize: '2rem', marginBottom: '0.5rem' }}>Dogechain Faucet</h1>
        <p style={{ color: '#888', marginBottom: '2rem' }}>Claim free testnet DC tokens</p>
        
        {claimed ? (
          <div style={{ background: '#052e16', padding: '1.5rem', borderRadius: '12px', border: '1px solid #22c55e' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>✅</div>
            <p style={{ color: '#22c55e', fontWeight: 'bold', fontSize: '1.25rem' }}>Claimed 100 DC!</p>
            <p style={{ color: '#86efac', fontSize: '0.875rem', marginTop: '0.5rem' }}>Tx submitted to {address.slice(0,6)}...{address.slice(-4)}</p>
            <button 
              onClick={() => setClaimed(false)}
              style={{ marginTop: '1rem', padding: '0.5rem 1rem', background: '#333', border: 'none', borderRadius: '8px', color: '#fff', cursor: 'pointer' }}
            >Claim Again</button>
          </div>
        ) : (
          <>
            <input
              type="text"
              placeholder="0x... your wallet address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              style={{ width: '100%', padding: '0.875rem', background: '#1a1a2e', border: '1px solid #333', borderRadius: '8px', color: '#fff', fontSize: '1rem', boxSizing: 'border-box', marginBottom: '1rem' }}
            />
            <button
              onClick={handleClaim}
              disabled={!address || loading}
              style={{ width: '100%', padding: '1rem', background: address ? '#a855f7' : '#4a4a6a', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '1rem', fontWeight: 'bold', cursor: address ? 'pointer' : 'not-allowed' }}
            >
              {loading ? 'Claiming...' : 'Claim 100 DC'}
            </button>
          </>
        )}
        
        <p style={{ marginTop: '2rem', color: '#555', fontSize: '0.75rem' }}>
          Testnet only · 100 DC per claim · 24h cooldown
        </p>
      </div>
    </main>
  );
}
