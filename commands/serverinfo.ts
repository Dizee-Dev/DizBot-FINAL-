import { EmbedBuilder, Message } from "discord.js";
import type { Command } from "../index.ts";

const serverinfo: Command = {
  name: "serverinfo",
  description: "Show server info",
  async execute(message: Message) {
    const { guild } = message;
    if (!guild) return;

    const serverEmbed = new EmbedBuilder()
      .setTitle("📊 Server Information")
      .addFields(
        { name: "Server Name", value: guild.name, inline: true },
        { name: "Members", value: `${guild.memberCount}`, inline: true },
        { name: "Roles", value: `${guild.roles.cache.size}`, inline: true },
        { name: "Channels", value: `${guild.channels.cache.size}`, inline: true },
        {
          name: "Created On",
          value: `<t:${Math.floor(guild.createdTimestamp / 1000)}:D>`,
        }
      )
      .setColor("#3498db")
      .setTimestamp()
      .setFooter({ text: "Server Info" });

    await message.channel.send({ embeds: [serverEmbed] });
  },
};

export default serverinfo;
