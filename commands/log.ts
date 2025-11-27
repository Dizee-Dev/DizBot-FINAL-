import { EmbedBuilder, Message, TextChannel } from "discord.js";
import type { Command } from "../index.ts";

const logCmd: Command = {
  name: "log",
  description: "Log a moderation action to #logs (staff only)",
  staffOnly: true,
  async execute(message: Message, args: string[]) {
    const logText = args.join(" ").trim();
    const logChannelName = "logs";

    if (!logText) {
      return message.reply("Usage: `!log <details>`");
    }

    const logChannel = message.guild?.channels.cache.find(
      (ch) => ch.name === logChannelName && ch.isTextBased()
    ) as TextChannel | undefined;

    if (!logChannel) {
      return message.reply(`I couldn't find a #${logChannelName} channel.`);
    }

    const logEmbed = new EmbedBuilder()
      .setTitle("📝 Moderation Log")
      .addFields(
        { name: "Staff", value: `${message.author.tag}`, inline: true },
        { name: "Channel", value: `${message.channel}`, inline: true },
        { name: "Details", value: logText }
      )
      .setColor("#95a5a6")
      .setTimestamp();

    await logChannel.send({ embeds: [logEmbed] });
    await message.reply("Logged this action to the logs channel.");
  },
};

export default logCmd;
