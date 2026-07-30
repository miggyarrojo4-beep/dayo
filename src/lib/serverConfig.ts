import { existsSync, readFileSync } from "fs";
import { join } from "path";

type AppletConfig = {
  projectId?: string;
  firestoreDatabaseId?: string;
};

function readAppletConfig(): AppletConfig {
  const configPath = join(process.cwd(), "firebase-applet-config.json");
  if (!existsSync(configPath)) return {};

  const raw = readFileSync(configPath, "utf8").trim();
  if (!raw) return {};

  try {
    return JSON.parse(raw);
  } catch (error) {
    throw new Error(`Invalid firebase-applet-config.json: ${(error as Error).message}`);
  }
}

const appletConfig = readAppletConfig();

export const serverConfig = {
  port: Number(process.env.PORT || 3000),
  nodeEnv: process.env.NODE_ENV || "development",
  appUrl: process.env.APP_URL || `http://localhost:${process.env.PORT || 3000}`,
  firebase: {
    projectId: process.env.FIREBASE_PROJECT_ID || appletConfig.projectId || "",
    firestoreDatabaseId:
      process.env.FIREBASE_DATABASE_ID || appletConfig.firestoreDatabaseId || "(default)",
  },
  adminEmails: (process.env.ADMIN_EMAILS || "admin@dayoskitchen.com,admin@dayos.com")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean),
  demo: {
    enabled: process.env.ENABLE_DEMO_ACCOUNTS !== "false",
    adminEmail: process.env.DEMO_ADMIN_EMAIL || "admin@dayoskitchen.com",
    playerEmail: process.env.DEMO_PLAYER_EMAIL || "player@dayoskitchen.com",
  },
};

export function isConfiguredAdminEmail(email: string) {
  return serverConfig.adminEmails.includes(email.trim().toLowerCase());
}

export function isConfiguredDemoEmail(email: string) {
  const cleanEmail = email.trim().toLowerCase();
  return (
    serverConfig.demo.enabled &&
    [serverConfig.demo.adminEmail, serverConfig.demo.playerEmail, ...serverConfig.adminEmails]
      .map((value) => value.trim().toLowerCase())
      .includes(cleanEmail)
  );
}
