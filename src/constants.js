export const LEAGUE_START = 1051;
export const LEAGUE_END = 1075;
export const LEAGUES = Array.from(
  { length: LEAGUE_END - LEAGUE_START + 1 },
  (_, i) => LEAGUE_START + i
);

export const LEAGUE_META = [
  { leagueId: 1051, symbol: "2Z", nameKo: "더블제로" },
  { leagueId: 1052, symbol: "A", nameKo: "볼타" },
  { leagueId: 1053, symbol: "AAVE", nameKo: "에이브" },
  { leagueId: 1054, symbol: "ALGO", nameKo: "알고랜드" },
  { leagueId: 1055, symbol: "ALT", nameKo: "알트레이어" },
  { leagueId: 1056, symbol: "APT", nameKo: "앱토스" },
  { leagueId: 1057, symbol: "ARB", nameKo: "아비트럼" },
  { leagueId: 1058, symbol: "ATOM", nameKo: "코스모스" },
  { leagueId: 1059, symbol: "BERA", nameKo: "베라체인" },
  { leagueId: 1060, symbol: "CTC", nameKo: "크레딧코인" },
  { leagueId: 1061, symbol: "ERA", nameKo: "칼데라" },
  { leagueId: 1062, symbol: "FF", nameKo: "팔콘 파이낸스" },
  { leagueId: 1063, symbol: "IMX", nameKo: "이뮤터블엑스" },
  { leagueId: 1064, symbol: "INJ", nameKo: "인젝티브" },
  { leagueId: 1065, symbol: "KERNEL", nameKo: "커널 다오" },
  { leagueId: 1066, symbol: "LAYER", nameKo: "솔레이어" },
  { leagueId: 1067, symbol: "MIRA", nameKo: "미라" },
  { leagueId: 1068, symbol: "MNT", nameKo: "맨틀" },
  { leagueId: 1069, symbol: "POL", nameKo: "폴리곤 에코시스템 토큰" },
  { leagueId: 1070, symbol: "PROVE", nameKo: "석싱트" },
  { leagueId: 1071, symbol: "SAHARA", nameKo: "사하라에이아이" },
  { leagueId: 1072, symbol: "TREE", nameKo: "트리하우스" },
  { leagueId: 1073, symbol: "W", nameKo: "웜홀" },
  { leagueId: 1074, symbol: "XTZ", nameKo: "테조스" },
  { leagueId: 1075, symbol: "ZBT", nameKo: "제로베이스" }
];

export function getLeagueMeta(leagueId) {
  return LEAGUE_META.find((m) => m.leagueId === leagueId);
}

export const DEFAULT_HEADERS = {
  accept: "application/json, text/plain, */*",
  "app-id": "00004",
  "channel-id": "reactPC",
  language: "ko",
  origin: "https://www.bithumb.com",
  "os-type": "4",
  referer: "https://www.bithumb.com/",
  "user-agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36"
};

export const DATA_DIR = "data";
export const KST_OFFSET_MINUTES = 9 * 60;
