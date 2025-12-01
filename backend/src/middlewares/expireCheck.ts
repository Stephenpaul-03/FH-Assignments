import { prisma } from "../db/index";

let lastRun = 0;

export async function autoExpireMiddleware(req, res, next) {
  const now = Date.now();

  if (now - lastRun >= 30_000) {
    lastRun = now;
    await expirePromotions(); 
  }

  next();
}

async function expirePromotions() {
  const now = new Date();
  const nowISO = now.toISOString();

  const expiredIdsTime: number[] = [];
  const expiredIdsUsage: number[] = [];

  const timeExpiredPromos = await prisma.promotion.findMany({
    where: {
      end_datetime: { lt: now },
      status: { not: "expired" }
    },
    select: { id: true }
  });

  if (timeExpiredPromos.length > 0) {
    await prisma.promotion.updateMany({
      where: { id: { in: timeExpiredPromos.map(p => p.id) } },
      data: { status: "expired" }
    });

    expiredIdsTime.push(...timeExpiredPromos.map(p => p.id));
  }

  const usageCandidates = await prisma.promotion.findMany({
    where: {
      usage_limit: { not: null },
      status: { not: "expired" }
    }
  });

  const usageExpireList = usageCandidates.filter(
    p => p.usage_limit !== null && p.usage_count >= p.usage_limit
  );

  if (usageExpireList.length > 0) {
    await prisma.promotion.updateMany({
      where: { id: { in: usageExpireList.map(p => p.id) } },
      data: { status: "expired" }
    });

    expiredIdsUsage.push(...usageExpireList.map(p => p.id));
  }

  console.log("========== AUTO EXPIRE RUN ==========");
  console.log("Time:", nowISO);

  console.log("Expired by time:", expiredIdsTime.length);
  if (expiredIdsTime.length > 0) {
    console.log("IDs:", expiredIdsTime.join(", "));
  }

  console.log("Expired by usage:", expiredIdsUsage.length);
  if (expiredIdsUsage.length > 0) {
    console.log("IDs:", expiredIdsUsage.join(", "));
  }

  console.log("======================================");
}
