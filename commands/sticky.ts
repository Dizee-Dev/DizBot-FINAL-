import { EmbedBuilder, Message } from "discord.js";
import type { Command } from "../index.ts";
import { stickyMessages } from "./stickyStore.ts";

const sticky: Command = {
  name: "sticky",
  description: "Set a sticky message in this channel (staff only)",
  staffOnly: true,
  async execute(message: Message, args: string[]) {
    const stickyText = args.join(" ").trim();
    if (!stickyText) {
      return message.reply("Usage: `!sticky <message>`");
    }

    const existing = stickyMessages.get(message.channel.id);
    if (existing && existing.messageId) {
      const oldMsg = await message.channel.messages
        .fetch(existing.messageId)
        .catch(() => null);
      if (oldMsg) await oldMsg.delete().catch(() => null);
    }

    const embedFactory = () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle("📌 Sticky Message")
            .setDescription(stickyText)
            .setColor("#e91e63"),
        ],
      };
    };

    const stickyMsg = await message.channel.send(embedFactory());

    stickyMessages.set(message.channel.id, {
      text: stickyText,
      messageId: stickyMsg.id,
      embedFactory,
    });

    await message.reply("Sticky message set for this channel.");
  },
};

export default sticky;
