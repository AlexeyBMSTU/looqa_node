// Генерирует инициалы и цвет аватара как в Go-сервисах
const AVATAR_COLORS = [
  '#FF6B6B', '#FF8E53', '#FFCC02', '#51CF66',
  '#339AF0', '#845EF7', '#F06595', '#20C997',
];

export function generateAvatarInitials(username: string): string {
  return username.slice(0, 2).toUpperCase();
}

export function generateAvatarColor(username: string): string {
  let hash = 0;
  for (let i = 0; i < username.length; i++) {
    hash = username.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}
