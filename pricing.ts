/**
 * VEX Smart Pricing: 20% markup on landed purchase cost.
 * `costInIrt` must already include currency conversion and any known supplier fees.
 */
export function calculateSalePrice(costInIrt: number, profitPercent = 20): number {
  if (!Number.isFinite(costInIrt) || costInIrt < 0) throw new Error("Invalid purchase cost");
  if (!Number.isFinite(profitPercent) || profitPercent < 0 || profitPercent > 500) {
    throw new Error("Invalid profit percentage");
  }
  return Math.ceil(costInIrt * (1 + profitPercent / 100));
}
