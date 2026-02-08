import {prisma} from "../db/index";

export async function updateExpiredStatuses() {
  const now = new Date();

  await prisma.promotion.updateMany({
    where: {
      end_datetime: { lt: now },
      status: { not: "expired" }
    },
    data: { status: "expired" }
  });

  const overUsedPromos = await prisma.promotion.findMany({
    where: {
      usage_limit: { not: null },
      status: { not: "expired" },
    }
  });

  const toExpire = overUsedPromos
    .filter(p => p.usage_limit !== null && p.usage_count >= p.usage_limit)
    .map(p => p.id);

  if (toExpire.length > 0) {
    await prisma.promotion.updateMany({
      where: { id: { in: toExpire } },
      data: { status: "expired" }
    });
  }
}

