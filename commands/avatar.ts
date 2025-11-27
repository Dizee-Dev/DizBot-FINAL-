import { EmbedBuilder, Message } from "discord.js";
import type { Command } from "../index.ts";

const avatar: Command = {
  name: "avatar",
  description: "Show a user's avatar",
  async execute(message: Message) {
    const target = message.mentions.users.first() || message.author;

    const avatarEmbed = new EmbedBuilder()
      .setTitle(`🖼️ Avatar: ${target.username}`)
      .setImage(target.displayAvatarURL({ size: 2048, extension: "png" }))
      .setColor("#e67e22")
      .setTimestamp()
      .setFooter({ text: "Avatar Viewer" });

    await message.channel.send({ embeds: [avatarEmbed] });
  },
};

export default avatar;
