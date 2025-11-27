import { ChannelType, Message, TextChannel } from "discord.js";
import type { Command } from "../index.ts";

const slowmode: Command = {
  name: "slowmode",
  description: "Set slowmode in the current channel (staff only)",
  staffOnly: true,
  async execute(message: Message, args: string[]) {
    if (message.channel.type !== ChannelType.GuildText) return;

    const seconds = parseInt(args[0] || "0", 10);
    if (isNaN(seconds) || seconds < 0 || seconds > 21600) {
      return message.reply("Usage: `!slowmode <seconds (0-21600)>`");
    }

    const channel = message.channel as TextChannel;
    await channel.setRateLimitPerUser(seconds);

    await message.reply(
      seconds === 0
        ? "Slowmode disabled in this channel."
        : `Slowmode set to **${seconds}** seconds.`
    );
  },
};

export default slowmode;
