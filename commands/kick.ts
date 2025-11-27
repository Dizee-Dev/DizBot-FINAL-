import { Message } from "discord.js";
import type { Command } from "../index.ts";

const kick: Command = {
  name: "kick",
  description: "Kick a member (staff only)",
  staffOnly: true,
  async execute(message: Message, args: string[]) {
    const target = message.mentions.members?.first();
    if (!target) {
      return message.reply("Usage: `!kick @user [reason]`");
    }

    const reason = args.slice(1).join(" ") || "No reason provided.";

    if (!target.kickable) {
      return message.reply("I cannot kick this user (check my role position & permissions).");
    }

    await target.kick(reason);
    await message.reply(`✅ Kicked **${target.user.tag}**. Reason: ${reason}`);
  },
};

export default kick;
