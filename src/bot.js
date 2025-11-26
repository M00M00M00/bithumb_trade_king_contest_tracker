import "dotenv/config";
import { Client, Collection, GatewayIntentBits } from "discord.js";
import { data as rankData, execute as rankExecute } from "./commands/rank.js";
import { fetchAndPersist } from "./service.js";
import { kstDateKey } from "./time.js";

const token = process.env.DISCORD_TOKEN;

if (!token) {
  console.error("DISCORD_TOKEN 이 .env 에 설정되어 있어야 합니다.");
  process.exit(1);
}

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
const commands = new Collection();
commands.set(rankData.name, { data: rankData, execute: rankExecute });

client.once("ready", () => {
  console.log(`로그인 완료: ${client.user.tag}`);
});

client.on("interactionCreate", async (interaction) => {
  if (!interaction.isChatInputCommand()) return;
  const command = commands.get(interaction.commandName);
  if (!command) return;
  try {
    await command.execute(interaction);
  } catch (err) {
    console.error(err);
    if (interaction.deferred || interaction.replied) {
      await interaction.editReply("명령 실행 중 오류가 발생했습니다.");
    } else {
      await interaction.reply("명령 실행 중 오류가 발생했습니다.");
    }
  }
});

// 자동 갱신: 기본 30분 간격으로 오늘 스냅샷 갱신 및 날짜 변경 시 새 파일 생성
const AUTO_FETCH_MINUTES = Number(process.env.AUTO_FETCH_MINUTES ?? 30);
let autoRunning = false;
let lastDateKey = null;

async function autoRefresh() {
  if (autoRunning) return;
  autoRunning = true;
  try {
    const currentKey = kstDateKey();
    const result = await fetchAndPersist();
    lastDateKey = result.dateKey;
    console.log(
      `[auto] ${result.dateKey} 스냅샷 저장 (기준 ${result.baselineDateKey ?? "없음"})`
    );
    if (result.dateKey !== currentKey) {
      console.warn("[auto] 날짜 계산 불일치 감지");
    }
  } catch (err) {
    console.error("[auto] 자동 갱신 실패:", err.message);
  } finally {
    autoRunning = false;
  }
}

function startAutoRefresh() {
  autoRefresh(); // startup fetch
  const intervalMs = AUTO_FETCH_MINUTES * 60 * 1000;
  setInterval(() => autoRefresh(), intervalMs);
  console.log(`[auto] ${AUTO_FETCH_MINUTES}분 주기로 자동 갱신을 수행합니다.`);
}

startAutoRefresh();
client.login(token);
