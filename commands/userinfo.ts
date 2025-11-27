import { EmbedBuilder, Message } from "discord.js";
import type { Command } from "../index.ts";

const userinfo: Command = {
  name: "userinfo",
  description: "Show info for a user",
  async execute(message: Message) {
    const target = message.mentions.users.first() || message.author;
    const member = message.guild?.members.cache.get(target.id);
    if (!member) return;

    const userEmbed = new EmbedBuilder()
      .setTitle(`👤 User Info: ${target.username}`)
      .setThumbnail(target.displayAvatarURL({ size: 1024 }))
      .addFields(
        { name: "Username", value: target.username, inline: true },
        { name: "User ID", value: target.id, inline: true },
        {
          name: "Account Created",
          value: `<t:${Math.floor(target.createdTimestamp / 1000)}:D>`,
        },
        {
          name: "Joined Server",
          value: `<t:${Math.floor((member.joinedTimestamp ?? 0) / 1000)}:D>`,
        }
      )
      .setColor("#9b59b6")
      .setTimestamp()
      .setFooter({ text: "User Info" });

    await message.channel.send({ embeds: [userEmbed] });
  },
};

export default userinfo;
