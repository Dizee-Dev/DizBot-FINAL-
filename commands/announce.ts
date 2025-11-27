import { EmbedBuilder, Message, TextChannel } from "discord.js";
import type { Command } from "../index.ts";

const ANNOUNCE_CHANNEL_ID = "1366564934661443676";

const announce: Command = {
  name: "announce",
  description: "Send an announcement to the configured channel (staff only)",
  staffOnly: true,
  async execute(message: Message, args: string[]) {
    const content = args.join(" ").trim();
    if (!content) {
      return message.reply("Usage: `!announce <message>`");
    }

    const channel = message.guild?.channels.cache.get(ANNOUNCE_CHANNEL_ID) as
      | TextChannel
      | undefined;

    if (!channel) {
      return message.reply(
        "Could not find the announcements channel. Check the channel ID in the code."
      );
    }

    const embed = new EmbedBuilder()
      .setAuthor({
        name: message.author.username,
        iconURL: message.author.displayAvatarURL(),
      })
      .setTitle("📢 Announcement")
      .setDescription(`**${content}**`)
      .setColor("#57F287")
      .setTimestamp()
      .setFooter({ text: "DizBot" });

    await channel.send({ embeds: [embed] });
    await message.reply("Announcement sent.");
  },
};

export default announce;
