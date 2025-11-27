import { Message } from "discord.js";
import type { Command } from "../index.ts";

const ban: Command = {
  name: "ban",
  description: "Ban a member (staff only)",
  staffOnly: true,
  async execute(message: Message, args: string[]) {
    const target = message.mentions.members?.first();
    if (!target) {
      return message.reply("Usage: `!ban @user [reason]`");
    }

    const reason = args.slice(1).join(" ") || "No reason provided.";

    if (!target.bannable) {
      return message.reply("I cannot ban this user (check my role position & permissions).");
    }

    await target.ban({ reason });
    await message.reply(`✅ Banned **${target.user.tag}**. Reason: ${reason}`);
  },
};

export default ban;
