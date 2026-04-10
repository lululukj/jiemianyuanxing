/** 生成一次性邀请 token（浏览器内随机） */
export function generateInviteToken(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  const bytes = new Uint8Array(16);
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i++) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

const INVITE_BASE = "https://mall.example.com/invite/member";

export function buildInviteUrl(): string {
  const token = generateInviteToken();
  return `${INVITE_BASE}?token=${encodeURIComponent(token)}`;
}
