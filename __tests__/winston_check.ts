import { appLogger, dbLogger, cliLogger } from "../src/utils/logger";

const simulateAsyncOp = (label: string, duration = 1000) =>
  new Promise((resolve) => {
    appLogger.info(`[ASYNC] ${label} started`);
    setTimeout(() => {
      appLogger.info(`[ASYNC] ${label} completed`);
      resolve(true);
    }, duration);
  });

const testLogger = async () => {
  console.log("🚀 Starting Logger Test Suite...\n");

  appLogger.info("APP: Info level log - Everything’s running smooth.");
  appLogger.warn("APP: Warning log - Something looks suspicious but still fine.");
  appLogger.error("APP: Error log - Something went wrong.");
  appLogger.debug("APP: Debug log - For dev mode visibility.");

  cliLogger.info("CLI: Info log - Menu opened successfully.");
  cliLogger.warn("CLI: Warning log - User selected invalid option.");
  cliLogger.error("CLI: Error log - CLI crashed mid-operation.");


  dbLogger.info("DB: Connected successfully.");
  dbLogger.warn("DB: Slow query detected (1200ms).");
  dbLogger.error("DB: Connection timeout.");
  dbLogger.debug("DB: Executing SELECT * FROM items;");

  try {
    throw new Error("Simulated app crash for testing error logging.");
  } catch (err) {
    appLogger.error("Caught simulated error:", { err });
  }


  await simulateAsyncOp("Mock Database Write", 500);


  cliLogger.info("CLI: Structured log test", {
    user: "admin",
    action: "delete-item",
    itemId: "12345",
    success: true,
  });


  try {
    const response = await fakeNetworkCall();
    appLogger.info("Network call response:", { response });
  } catch (error) {
    appLogger.error("Simulated network call failed:", { error });
  }

  console.log("\nLogger test completed.");
};


const fakeNetworkCall = async () => {
  return new Promise((_, reject) =>
    setTimeout(() => reject(new Error("Fake network timeout")), 700)
  );
};

testLogger().catch((err) => {
  console.error("Logger test failed:", err);
});
