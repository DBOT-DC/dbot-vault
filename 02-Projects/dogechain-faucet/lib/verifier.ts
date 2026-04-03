/* eslint-disable @typescript-eslint/no-unused-vars */
// OAuth verification helpers
// TODO: Implement when Dogechain testnet is live

export type VerificationLevel = 'none' | 'discord' | 'github';

export interface VerificationResult {
  valid: boolean;
  level: VerificationLevel;
  username?: string;
  error?: string;
}

export async function verifyDiscord(_token: string): Promise<VerificationResult> {
  return { valid: false, level: 'discord', error: 'Testnet not live' };
}

export async function verifyGitHub(_token: string): Promise<VerificationResult> {
  return { valid: false, level: 'github', error: 'Testnet not live' };
}
