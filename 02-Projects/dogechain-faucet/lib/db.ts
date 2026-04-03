/* eslint-disable @typescript-eslint/no-unused-vars */
// SQLite database for rate limiting and claim logs
// TODO: Implement when Dogechain testnet is live

export async function initDb() {
  console.log('[DB] SQLite initialization stub — testnet not live');
}

export async function recordClaim(address: string, amount: number, _txHash: string, _verificationLevel: string) {
  console.log(`[DB] Record claim stub: ${address} -> ${amount} tDOGE`);
}

export async function getClaimsByAddress(_address: string) {
  return [];
}
