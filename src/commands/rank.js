import { EmbedBuilder, SlashCommandBuilder } from "discord.js";
import { TARGET_NICKNAME } from "../config.js";
import { getLeagueMeta } from "../constants.js";
import { fetchAndPersist } from "../service.js";
import { isoWithKst, kstDateKey } from "../time.js";

function formatNumber(val) {
  return val == null ? "미노출" : Number(val).toLocaleString("ko-KR");
}

function formatVolumeDelta(delta) {
  if (delta == null) return "N/A";
  if (delta === 0) return "0";
  const sign = delta > 0 ? "+" : "-";
  return `${sign}${Math.abs(delta).toLocaleString("en-US")}`;
}

function formatRankDelta(delta) {
  if (delta == null) return "N/A";
  if (delta === 0) return "변동없음";
  const arrow = delta > 0 ? "↑" : "↓";
  return `${arrow}${Math.abs(delta)}`;
}

function formatRow(row) {
  const meta = getLeagueMeta(row.leagueId);
  const header = meta ? `${meta.symbol} · ${meta.nameKo}` : `리그 ${row.leagueId}`;
  if (row.error) {
    return { name: header, value: `오류: ${row.error}`, inline: true };
  }
  const rankText = row.rank != null ? `${row.rank} (${formatRankDelta(row.deltaRank)})` : "미노출";
  const volDelta = formatVolumeDelta(row.deltaVolume);
  const volText = `${formatNumber(row.volume)} (${volDelta})`;
  return {
    name: header,
    value: `순위: **${rankText}**\n거래량: **${volText}**`,
    inline: true
  };
}

function buildEmbed({ dateKey, rows, totals, baselineDateKey }) {
  const baselineLabel = baselineDateKey ?? "없음";
  const description = [
    `총 거래량: **${totals.currentTotal.toLocaleString("ko-KR")}** (${formatVolumeDelta(
      totals.deltaTotal
    )})`,
    `비교 기준: ${baselineLabel}`
  ].join("\n");

  const embed = new EmbedBuilder()
    .setTitle("제14회 빗썸 거래왕 인이 화이팅!")
    .setDescription(description)
    .setColor(0xff7f50)
    .addFields(rows.map(formatRow))
    .setFooter({
      text: `오늘: ${dateKey} / 비교: ${baselineLabel} / 기준 KST ${isoWithKst()}`
    })
    .setTimestamp(new Date());

  return embed;
}

export const data = new SlashCommandBuilder()
  .setName("rank")
  .setDescription("지정 닉네임의 리그별 거래량/순위를 조회합니다 (전일 대비 포함).");

export async function execute(interaction) {
  await interaction.deferReply();
  try {
    const result = await fetchAndPersist();
    const embed = buildEmbed(result);
    await interaction.editReply({ embeds: [embed] });
  } catch (err) {
    await interaction.editReply(`오류가 발생했습니다: ${err.message}`);
  }
}
