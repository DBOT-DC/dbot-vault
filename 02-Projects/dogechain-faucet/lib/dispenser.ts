// Dispenser — sends tDOGE to developer wallets
// TODO: Implement when Dogechain testnet is live

export interface DispenseResult {
  success: boolean;
  txHash?: string;
  error?: string;
}

export async function dispense(address: string, amount: number): Promise<DispenseResult> {
  // TODO: Use Dogechain testnet RPC to send tDOGE
  // const wallet = new Wallet(process.env.FAUCET_PRIVATE_KEY, provider);
  // const tx = await wallet.sendTransaction({ to: address, value: parseEther(String(amount / 100000)) });
  // await tx.wait();
  // return { success: true, txHash: tx.hash };
  
  console.log(`[Dispenser] Dispense stub: ${amount} tDOGE to ${address}`);
  return {
    success: false,
    error: 'Testnet not live — dispense disabled',
  };
}
