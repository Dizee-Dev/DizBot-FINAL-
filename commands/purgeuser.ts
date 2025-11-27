import { EmbedBuilder, Message, TextChannel } from "discord.js";
import type { Command } from "../index.ts";

const purgeUser: Command = {
  name: "purgeuser",
  description: "Purge messages from a specific user (staff only)",
  staffOnly: true,
  aliases: ["purge-user", "purge user"],
  async execute(message: Message) {
    const target = message.mentions.users.first();
    if (!target) {
      return message.reply("You must mention a user. Example: `!purge user @Name`");
    }

    if (!message.channel.isTextBased() || message.channel.isDMBased()) return;
    const messages = await message.channel.messages.fetch({ limit: 100 });
    const filtered = messages.filter((msg) => msg.author.id === target.id);

    await (message.channel as TextChannel).bulkDelete(filtered, true);

    const purgeUserEmbed = new EmbedBuilder()
      .setTitle("🧹 User Message Purge")
      .setDescription(`Deleted **${filtered.size}** messages from **${target.username}**.`)
      .setColor("#e67e22")
      .setTimestamp();

    await message.channel.send({ embeds: [purgeUserEmbed] });
  },
};

export default purgeUser;
