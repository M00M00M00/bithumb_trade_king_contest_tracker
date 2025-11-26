import "dotenv/config";

const nickname = process.env.TARGET_NICKNAME?.trim();

if (!nickname) {
  console.error("환경변수 TARGET_NICKNAME 이 필요합니다.");
  process.exit(1);
}

export const TARGET_NICKNAME = nickname;
