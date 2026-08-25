export interface JwtPayload {
  sub: string;
  username: string;
  role: 'qa' | 'owner' | 'admin';
  iat?: number;
  exp?: number;
}
