import { Message, EmbedBuilder } from "discord.js";

export default {
  name: "rules",
  description: "Show server rules",
  async execute(message: Message, _args: string[]) {
    const rulesEmbed = new EmbedBuilder()
      .setTitle("Rules")
      .setDescription(
        "1. Be respectful to everyone.\n" +
          "2. No harassment, hate speech, or discrimination.\n" +
          "3. No spamming or flooding channels with messages, images, or pings.\n" +
          "4. Keep all content appropriate — no NSFW or illegal material.\n" +
          "5. Follow Discord's Terms of Service and Community Guidelines.\n" +
          "6. No advertising or self-promotion without permission.\n" +
          "7. Listen to staff and follow their instructions."
      )
      .setColor("#05f541")
      .setTimestamp()
      .setFooter({ text: "Diz's Server" });

    await message.channel.send({ embeds: [rulesEmbed] });
  },
};
