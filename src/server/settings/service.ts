import { db } from "@/server/db/client";
import { createChildLogger } from "@/server/logging";
import { DEFAULT_SETTINGS, type SettingsCategory, type SettingsMap } from "./types";
import type { Prisma } from "@prisma/client";

const log = createChildLogger("settings");

export const settingsService = {
  async getAll(): Promise<Partial<SettingsMap>> {
    const settings = await db.setting.findMany();
    const result: Record<string, Record<string, unknown>> = {};

    for (const setting of settings) {
      if (!result[setting.category]) {
        result[setting.category] = {};
      }
      result[setting.category][setting.key] = setting.value;
    }

    return result as Partial<SettingsMap>;
  },

  async getCategory(category: SettingsCategory): Promise<SettingsMap[SettingsCategory]> {
    const settings = await db.setting.findMany({
      where: { category },
    });

    const defaults = DEFAULT_SETTINGS[category];
    const result = { ...defaults } as Record<string, unknown>;

    for (const setting of settings) {
      result[setting.key] = setting.value;
    }

    return result as SettingsMap[SettingsCategory];
  },

  async get(key: string): Promise<unknown> {
    const setting = await db.setting.findUnique({ where: { key } });
    return setting?.value;
  },

  async set(category: SettingsCategory, key: string, value: unknown): Promise<void> {
    const stringValue = typeof value === "string" ? value : JSON.stringify(value);
    await db.setting.upsert({
      where: { key },
      create: { key, value: stringValue, category },
      update: { value: stringValue },
    });
    log.info({ category, key }, "Setting updated");
  },

  async setMany(category: SettingsCategory, data: Record<string, unknown>): Promise<void> {
    const operations = Object.entries(data).map(([key, value]) => {
      const stringValue = typeof value === "string" ? value : JSON.stringify(value);
      return db.setting.upsert({
        where: { key },
        create: { key, value: stringValue, category },
        update: { value: stringValue },
      });
    });

    await db.$transaction(operations);
    log.info({ category, keys: Object.keys(data) }, "Settings batch updated");
  },

  async initialize(): Promise<void> {
    for (const [category, defaults] of Object.entries(DEFAULT_SETTINGS)) {
      for (const [key, value] of Object.entries(defaults)) {
        const existing = await db.setting.findUnique({ where: { key } });
        if (!existing) {
          const stringValue = typeof value === "string" ? value : JSON.stringify(value);
          await db.setting.create({
            data: { key, value: stringValue, category },
          });
        }
      }
    }
    log.info("Default settings initialized");
  },
};
