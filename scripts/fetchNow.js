import "dotenv/config";
import { fetchAndPersist } from "../src/service.js";

async function main() {
  const result = await fetchAndPersist();
  console.log(
    `저장 완료: ${result.dateKey} (비교 기준: ${result.baselineDateKey ?? "없음"})`
  );
  console.log(
    `총 거래량: ${result.totals.currentTotal.toLocaleString("en-US")} (${result.totals.deltaTotal.toLocaleString("en-US")})`
  );
}

main().catch((err) => {
  console.error("fetch 실패:", err);
  process.exit(1);
});
