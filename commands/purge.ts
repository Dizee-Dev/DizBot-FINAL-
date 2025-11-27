import { EmbedBuilder, Message, TextChannel } from "discord.js";
import type { Command } from "../index.ts";

const purge: Command = {
  name: "purge",
  description: "Bulk delete messages (staff only)",
  staffOnly: true,
  async execute(message: Message, args: string[]) {
    if (
      message.content.startsWith("!purge user") ||
      message.content.startsWith("!purge bots") ||
      message.content.startsWith("!purge images")
    ) {
      return; // handled by other commands
    }

    let amount = parseInt(args[0], 10);

    if (isNaN(amount)) amount = 50;
    if (amount > 100) amount = 100;

    try {
      if (!message.channel.isTextBased() || message.channel.isDMBased()) return;
      await (message.channel as TextChannel).bulkDelete(amount, true);

      const purgeEmbed = new EmbedBuilder()
        .setTitle("🧹 Channel Purged")
        .setDescription(`Deleted **${amount}** messages in this channel.`)
        .setColor("#e74c3c")
        .setTimestamp()
        .setFooter({ text: "Message Purge" });

      await message.channel.send({ embeds: [purgeEmbed] });
    } catch (error) {
      console.error(error);
      await message.reply(
        "I could not delete messages (messages older than 14 days cannot be deleted)."
      );
    }
  },
};

export default purge;
