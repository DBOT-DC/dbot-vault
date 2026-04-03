/* eslint-disable @typescript-eslint/no-unused-vars */
// Rate limiting logic
// TODO: Implement when Dogechain testnet is live

export interface RateLimitConfig {
  maxClaims: number;
  windowHours: number;
}

export const VERIFICATION_LIMITS: Record<string, RateLimitConfig> = {
  none: { maxClaims: 1, windowHours: 24 },
  discord: { maxClaims: 3, windowHours: 24 },
  github: { maxClaims: 10, windowHours: 24 },
};

export async function checkRateLimit(
  _address: string,
  _verificationLevel: string
): Promise<{ allowed: boolean; nextClaimAt: Date | null }> {
  return { allowed: true, nextClaimAt: null };
}

export async function recordClaim(address: string, verificationLevel: string) {
  console.log(`[RateLimit] Recorded claim for ${address} (${verificationLevel})`);
}
