import { EmbedBuilder, Message, TextChannel } from "discord.js";
import type { Command } from "../index.ts";

const purgeImages: Command = {
  name: "purgeimages",
  description: "Purge messages containing attachments (staff only)",
  staffOnly: true,
  aliases: ["purge-images", "purge images"],
  async execute(message: Message) {
    if (!message.channel.isTextBased() || message.channel.isDMBased()) return;

    const messages = await message.channel.messages.fetch({ limit: 100 });
    const filtered = messages.filter((msg) => msg.attachments.size > 0);

    await (message.channel as TextChannel).bulkDelete(filtered, true);

    const purgeImagesEmbed = new EmbedBuilder()
      .setTitle("🖼️ Image Purge")
      .setDescription(`Deleted **${filtered.size}** messages with images or attachments.`)
      .setColor("#3498db")
      .setTimestamp();

    await message.channel.send({ embeds: [purgeImagesEmbed] });
  },
};

export default purgeImages;
