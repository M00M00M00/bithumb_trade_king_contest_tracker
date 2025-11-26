import "dotenv/config";
import { REST, Routes } from "discord.js";
import { data as rankData } from "../src/commands/rank.js";

const token = process.env.DISCORD_TOKEN;
const clientId = process.env.DISCORD_CLIENT_ID;
const guildId = process.env.DISCORD_GUILD_ID;

if (!token || !clientId) {
  console.error("DISCORD_TOKEN, DISCORD_CLIENT_ID 를 .env에 설정하세요.");
  process.exit(1);
}

const commands = [rankData.toJSON()];
const rest = new REST({ version: "10" }).setToken(token);

async function main() {
  if (guildId) {
    await rest.put(Routes.applicationGuildCommands(clientId, guildId), { body: commands });
    console.log(`길드(${guildId})에 명령 등록 완료`);
  } else {
    await rest.put(Routes.applicationCommands(clientId), { body: commands });
    console.log("글로벌 명령 등록 완료 (적용까지 수 분 걸릴 수 있음)");
  }
}

main().catch((err) => {
  console.error("명령 등록 실패:", err);
  process.exit(1);
});
