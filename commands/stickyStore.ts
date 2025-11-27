import type { EmbedBuilder } from "discord.js";

export interface StickyData {
  text: string;
  messageId?: string;
  embedFactory: () => { embeds: [EmbedBuilder] };
}

export const stickyMessages = new Map<string, StickyData>();
