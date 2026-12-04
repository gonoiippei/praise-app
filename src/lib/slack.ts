// Slack のメンション文字列を作る
// - 個人（U… / W…）: <@U0123456789>
// - ユーザーグループ（S…）: <!subteam^S0123456789>（グループ全員に通知が飛ぶ）
// - ID未登録: 名前をそのまま表示
export function slackMention(slackId: string | null | undefined, fallbackName = ''): string {
  const id = slackId?.trim()
  if (!id) return fallbackName
  if (id.startsWith('S')) return `<!subteam^${id}>`
  return `<@${id}>`
}
