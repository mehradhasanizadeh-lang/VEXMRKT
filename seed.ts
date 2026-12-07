import { PrismaClient, ProductKind, Platform, CurrencyCode } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const categories = [
    ["Gift Cards", "gift-cards"], ["PlayStation Plus", "playstation-plus"],
    ["Xbox Game Pass", "xbox-game-pass"], ["Games", "games"],
    ["Premium & Currencies", "premium-currencies"], ["NFT Hunter", "nft-hunter"],
  ];
  for (const [name, slug] of categories) {
    await prisma.category.upsert({ where: { slug }, update: {}, create: { name, slug } });
  }
  await prisma.pricingConfig.upsert({
    where: { id: "vex-default-pricing" }, update: {},
    create: { id: "vex-default-pricing", name: "VEX default", defaultProfitPercent: 20, refreshIntervalSec: 300, maxChangePercent: 10 },
  });
  // Example products are intentionally not created: real supplier costs must be entered by an admin.
  console.log("VEX seed completed: categories and default pricing created.", ProductKind.GIFT_CARD, Platform.PLAYSTATION, CurrencyCode.USD);
}
main().finally(async () => prisma.$disconnect());
