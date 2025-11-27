import { ChannelType, EmbedBuilder, Message } from "discord.js";
import type { Command } from "../index.ts";

const channelinfo: Command = {
  name: "channelinfo",
  description: "Show info about the current channel",
  async execute(message: Message) {
    const ch = message.channel;

    const embed = new EmbedBuilder()
      .setTitle("📺 Channel Info")
      .addFields(
        { name: "Name", value: `${ch}`, inline: true },
        { name: "ID", value: ch.id, inline: true },
        {
          name: "Type",
          value: ChannelType[ch.type] ?? "Unknown",
          inline: true,
        }
      )
      .setColor("#2980b9")
      .setTimestamp();

    await message.channel.send({ embeds: [embed] });
  },
};

export default channelinfo;
