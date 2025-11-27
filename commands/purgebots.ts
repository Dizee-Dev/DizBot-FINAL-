import { EmbedBuilder, Message, TextChannel } from "discord.js";
import type { Command } from "../index.ts";

const purgeBots: Command = {
  name: "purgebots",
  description: "Purge bot messages (staff only)",
  staffOnly: true,
  aliases: ["purge-bots", "purge bots"],
  async execute(message: Message) {
    if (!message.channel.isTextBased() || message.channel.isDMBased()) return;

    const messages = await message.channel.messages.fetch({ limit: 100 });
    const filtered = messages.filter((msg) => msg.author.bot);

    await (message.channel as TextChannel).bulkDelete(filtered, true);

    const purgeBotsEmbed = new EmbedBuilder()
      .setTitle("🤖 Bot Message Purge")
      .setDescription(`Deleted **${filtered.size}** bot messages.`)
      .setColor("#9b59b6")
      .setTimestamp();

    await message.channel.send({ embeds: [purgeBotsEmbed] });
  },
};

export default purgeBots;
