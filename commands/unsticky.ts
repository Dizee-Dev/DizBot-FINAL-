import { Message } from "discord.js";
import type { Command } from "../index.ts";
import { stickyMessages } from "./stickyStore.ts";

const unsticky: Command = {
  name: "unsticky",
  description: "Remove the sticky message in this channel (staff only)",
  staffOnly: true,
  async execute(message: Message) {
    const existing = stickyMessages.get(message.channel.id);
    if (!existing) {
      return message.reply("There is no sticky message set for this channel.");
    }

    if (existing.messageId) {
      const oldMsg = await message.channel.messages
        .fetch(existing.messageId)
        .catch(() => null);
      if (oldMsg) await oldMsg.delete().catch(() => null);
    }

    stickyMessages.delete(message.channel.id);
    await message.reply("Sticky message removed for this channel.");
  },
};

export default unsticky;
