import { EmbedBuilder, Message } from "discord.js";
import type { Command } from "../index.ts";

const roleinfo: Command = {
  name: "roleinfo",
  description: "Show info about a role",
  async execute(message: Message) {
    const role =
      message.mentions.roles.first() ||
      message.guild?.roles.cache.find((r) =>
        r.name.toLowerCase() === message.content.split(" ").slice(1).join(" ").toLowerCase()
      );

    if (!role) {
      return message.reply("Mention a role or provide its exact name. Example: `!roleinfo @Staff`");
    }

    const embed = new EmbedBuilder()
      .setTitle(`🎭 Role Info: ${role.name}`)
      .addFields(
        { name: "ID", value: role.id, inline: true },
        { name: "Color", value: role.hexColor, inline: true },
        { name: "Members", value: `${role.members.size}`, inline: true }
      )
      .setColor(role.color || 0xffffff)
      .setTimestamp();

    await message.channel.send({ embeds: [embed] });
  },
};

export default roleinfo;
