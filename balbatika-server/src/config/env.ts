import 'dotenv/config';
import type { SignOptions } from "jsonwebtoken";

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function optional(name: string, fallback: string): string {
  return process.env[name] ?? fallback;
}

export const env = {
  PORT: Number(optional('PORT', '5000')),

  SEED_ADMIN_NAME: optional('SEED_ADMIN_NAME', ""),
  SEED_ADMIN_EMAIL: optional('SEED_ADMIN_EMAIL', ""),
  SEED_ADMIN_PASSWORD: optional('SEED_ADMIN_PASSWORD', ""),

  ACCESS_TOKEN_SECRET: required('ACCESS_TOKEN_SECRET'),
  REFRESH_TOKEN_SECRET: required('REFRESH_TOKEN_SECRET'),
  ACCESS_TOKEN_TTL: optional('ACCESS_TOKEN_TTL', '15m') as SignOptions["expiresIn"],
  REFRESH_TOKEN_TTL: optional('REFRESH_TOKEN_TTL', '7d') as SignOptions["expiresIn"],

  MONGO_DB_URI: required('MONGO_DB_URI'),

  CLIENT_SITE_ORIGIN: optional('CLIENT_SITE_ORIGIN', 'http://localhost:3000'),
} as const;