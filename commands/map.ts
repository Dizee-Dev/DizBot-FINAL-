import { Message, EmbedBuilder } from "discord.js";

const MAP_URL = "https://kappa.lol/JQRjqh";

export default {
  name: "map",
  description: "Show full city map",
  async execute(message: Message, _args: string[]) {
    const mapEmbed = new EmbedBuilder()
      .setTitle("🗺️ City Map")
      .setDescription("This is the full Oulsen SatMap used in the city.")
      .setImage(MAP_URL)
      .setColor("#2ecc71")
      .setTimestamp()
      .setFooter({ text: "Map Viewer" });

    await message.channel.send({ embeds: [mapEmbed] });
  },
};
