import { ChannelType, Message, TextChannel } from "discord.js";
import type { Command } from "../index.ts";

const lockdown: Command = {
  name: "lockdown",
  description: "Lock or unlock the current channel (staff only)",
  staffOnly: true,
  async execute(message: Message, args: string[]) {
    if (message.channel.type !== ChannelType.GuildText) return;

    const mode = (args[0] || "").toLowerCase();
    if (!["on", "off"].includes(mode)) {
      return message.reply("Usage: `!lockdown on` or `!lockdown off`");
    }

    const channel = message.channel as TextChannel;

    const everyoneRole = message.guild?.roles.everyone;
    if (!everyoneRole) return;

    const allowSend = mode === "off";

    await channel.permissionOverwrites.edit(everyoneRole, {
      SendMessages: allowSend,
    });

    await message.reply(
      mode === "on"
        ? "🔒 Channel is now in lockdown (members cannot send messages)."
        : "🔓 Channel lockdown lifted."
    );
  },
};

export default lockdown;
