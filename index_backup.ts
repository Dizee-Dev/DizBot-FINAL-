/* eslint-disable node/no-process-exit */
import fs from "node:fs";
import chalk from "chalk";
import { Client, EmbedBuilder, IntentsBitField, MessageFlags, Events, TextChannel, ApplicationCommandOptionType } from "discord.js";

const ANNOUNCE_CHANNEL_ID = "1366564934661443676";
const MAP_URL = "https://kappa.lol/JQRjqh";

interface Postal {
  code: string;
  x: number;
  y: number;
}

const postals: Postal[] = JSON.parse(fs.readFileSync("postals.json", "utf-8"));

const funFacts = [
  "Bananas are berries, but strawberries are not.",
  "Honey never spoils — archaeologists found 3000 year old honey still edible.",
  "Octopuses have three hearts.",
  "A group of flamingos is called a 'flamboyance'.",
  "You are more likely to be bitten by a person than a shark.",
];

const quotes = [
  '"The best way to predict the future is to create it." – Peter Drucker',
  '"Do what you can, with what you have, where you are." – Theodore Roosevelt',
  '"Success is not final; failure is not fatal." – Winston Churchill',
  '"Believe you can and you\'re halfway there." – Theodore Roosevelt',
  '"Dream big. Start small. Act now." – Robin Sharma',
];

const funMemesApiUrl = "https://meme-api.com/gimme";

const stickyMessages = new Map<string, { text: string; messageId: string }>();

import dotenv from "dotenv";
import fetch from "node-fetch";
import ora from "ora";
import prompts from "prompts";

dotenv.config();

console.log(chalk.bold.green("Discord Active Developer Badge"));
console.log(chalk.bold(chalk.red("Remember to do not share your Discord Bot token with anyone!\n")));
console.log(chalk.bold("This tool will help you to get the " + chalk.cyan.underline("Discord Active Developer Badge")));
console.log(chalk.bold("If you have any problem, please contact me on Discord: " + chalk.cyan.underline("majonez.exe") + "\n"));

export async function checkToken(value: string): Promise<boolean> {
  if (!value) return false;
  const res = await fetch("https://discord.com/api/v10/users/@me", {
    method: "GET",
    headers: {
      Authorization: `Bot ${value.toString()}`,
    },
  });
  return res.status !== 200 ? false : true;
}

function saveSettingsToEnv(token: string, community: boolean) {
  const envContent = `DISCORD_TOKEN=${token}\nCOMMUNITY_ENABLED=${community}`;
  fs.writeFileSync(".env", envContent);
  console.log(chalk.bold.green("✔ Settings saved to .env file!"));
}

let community, tokenPrompt;

if (process.env.DISCORD_TOKEN && process.env.COMMUNITY_ENABLED) {
  community = { value: process.env.COMMUNITY_ENABLED === "true" };
  tokenPrompt = { token: process.env.DISCORD_TOKEN };
  console.log(chalk.bold.green("✔ Using saved settings from .env file!"));
  const valid = await checkToken(tokenPrompt.token);
  if (!valid) {
    console.log(chalk.bold.red("✖ Invalid Discord Bot token in .env file!"));
    process.exit(0);
  }
}

if (!tokenPrompt) {
  community = await prompts({
    type: "confirm",
    name: "value",
    message: "You created new Discord Server and enabled Community in Server Settings?",
    initial: true,
  });

  if (!community.value) {
    console.log(chalk.bold.red("✖ You need to create new Discord Server and enable Community in Server Settings!"));
    process.exit(0);
  }

  tokenPrompt = await prompts({
    type: "password",
    name: "token",
    message: "Enter your Discord Bot token (you can paste it by pressing Ctrl + Shift + V):",
    validate: async (value: string) => {
      const valid = await checkToken(value);
      return valid ? true : "Invalid Discord Bot token!";
    },
  });

  const valid = await checkToken(tokenPrompt.token);
  if (!valid) {
    console.log(chalk.bold.red("✖ Invalid Discord Bot token!"));
    process.exit(0);
  }

  const remember = await prompts({
    type: "confirm",
    name: "value",
    message: "Remember settings for next time? (y/n)",
    initial: true,
  });

  if (remember.value) {
    saveSettingsToEnv(tokenPrompt.token, community.value);
  }
}

console.log();

const spinner = ora(chalk.bold("Running Discord Bot")).start();
const client = new Client({
  intents: [
    IntentsBitField.Flags.Guilds,
    IntentsBitField.Flags.GuildMessages,
    IntentsBitField.Flags.MessageContent,
  ],
});

try {
  client.login(tokenPrompt.token);
} catch (_e) {
  spinner.fail(chalk.bold("Error while logging in to Discord! GG, You broke Discord!"));
  process.exit(0);
}

const slashSpinner = ora(chalk.bold("Creating slash command interaction..."));
client.on("ready", async (client) => {
  spinner.succeed(chalk.bold(`Logged in as ${chalk.cyan.underline(client.user.tag)}!`));
  console.log(
    chalk.bold.green("✔") +
      chalk.bold(
        " Use this link to add your bot to your server: " +
          chalk.cyan.italic.underline(`https://discord.com/api/oauth2/authorize?client_id=${client.user.id}&scope=applications.commands%20bot\n`)
      )
  );
  await client.application?.commands.set([
    {
      name: "active",
      description: "Get the Discord Active Developer Badge",
    },
    {
      name: "announce",
      description: "Send a message to the announcements channel",
      options: [
        {
          name: "message",
          description: "The message to send",
          type: ApplicationCommandOptionType.String,
          required: true,
        },
      ],
    },
    {
      name: "help",
      description: "Show a list of available commands",
    },
  ]);
  slashSpinner.text = chalk.bold("Go to your Discord Server (where you added your bot) and use the slash command " + chalk.cyan.bold("/active\n"));
  slashSpinner.start();
});

client.on(Events.InteractionCreate, async (interaction) => {
  try {
    if (!interaction.isCommand()) return;
    if (interaction.commandName === "active") {
      console.log(chalk.bold.green("Slash command interaction received!"));
      const embed = new EmbedBuilder()
        .setAuthor({
          name: "Discord Active Developer Badge",
          iconURL: "https://cdn.discordapp.com/emojis/1040325165512396830.webp?size=64&quality=lossless",
        })
        .setTitle("You have successfully ran the slash command!")
        .setColor("#34DB98")
        .setDescription(
          "- Go to *https://discord.com/developers/active-developer* and claim your badge\n - Verification can take up to 24 hours, so wait patiently until you get your badge"
        )
        .setFooter({
          text: "Made by @majonez.exe",
          iconURL: "https://cdn.discordapp.com/emojis/1040325165512396830.webp?size=64&quality=lossless",
        });
      slashSpinner.succeed(
        chalk.bold(
          "You have successfully ran the slash command! Follow the instructions in Discord Message that you received!. Now you can close this application by pressing Ctrl + C"
        )
      );
      await interaction.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
    }

    if (interaction.commandName === "announce" && interaction.isChatInputCommand()) {
      const message = interaction.options.getString("message", true);
      const channel = client.channels.cache.get(ANNOUNCE_CHANNEL_ID) as TextChannel;
      
      if (channel) {
        const announceEmbed = new EmbedBuilder()
          .setAuthor({
            name: interaction.user.username,
            iconURL: interaction.user.displayAvatarURL(),
          })
          .setTitle("📢 Announcement")
          .setDescription(`**${message}**`)
          .setColor("#57F287")
          .setTimestamp()
          .setFooter({
            text: "DizBot",
          });
        
        await channel.send({ embeds: [announceEmbed] });
        console.log(chalk.bold.green(`Announcement sent: "${message}"`));
        await interaction.reply({ content: "Announcement sent!", flags: MessageFlags.Ephemeral });
      } else {
        console.log(chalk.bold.red("Could not find the announcements channel!"));
        await interaction.reply({ content: "Could not find the channel. Make sure the bot has access to it.", flags: MessageFlags.Ephemeral });
      }
    }

    if (interaction.commandName === "help" && interaction.isChatInputCommand()) {
      const helpEmbed = new EmbedBuilder()
        .setTitle("📘 Help Menu")
        .setDescription(
          [
            "**Prefix Commands:**",
            "`!rules` – Show server rules",
            "`!map` – Show full city map",
            "`!postal <code>` – Look up a postal",
            "`!serverinfo` – Server information",
            "`!userinfo [@user]` – User info",
            "`!avatar [@user]` – Show a user's avatar",
            "`!fact` – Random fun fact",
            "`!quote` – Random inspirational quote",
            "`!meme` – Random meme",
            "`!coinflip` – Flip a coin",
            "`!rps <rock|paper|scissors>` – Rock, paper, scissors",
            "`!guess <1-100>` – Guess the number",
            "`!remindme <time> <text>` – Set a reminder",
            "`!log <text>` – Log to #logs channel (staff)",
            "`!purge <amount>` – Bulk delete messages (staff)",
            "`!purge user @user` – Delete messages from a user (staff)",
            "`!purge bots` – Delete bot messages (staff)",
            "`!purge images` – Delete messages with attachments (staff)",
            "`!sticky <text>` – Set a sticky message (staff)",
            "`!unsticky` – Remove sticky message (staff)",
            "",
            "**Slash Commands:**",
            "`/help` – Show this menu",
            "`/announce <message>` – Send an announcement",
            "`/active` – Get active developer badge"
          ].join("\n")
        )
        .setColor("#2ecc71")
        .setTimestamp();

      await interaction.reply({ embeds: [helpEmbed], flags: MessageFlags.Ephemeral });
    }
  } catch {
    slashSpinner.fail(
      chalk.bold.red(
        "Error while creating slash command interaction! This can sometimes happen, but don't worry - just kick your bot from the server and run this application again!"
      )
    );
    process.exit(0);
  }
});

client.on(Events.MessageCreate, async (message) => {
  if (message.author.bot) return;

  if (!message.content.startsWith("!")) {
    const stickyData = stickyMessages.get(message.channel.id);
    if (stickyData) {
      try {
        if (stickyData.messageId) {
          const oldMsg = await message.channel.messages.fetch(stickyData.messageId).catch(() => null);
          if (oldMsg) await oldMsg.delete().catch(() => null);
        }

        const stickyEmbed = new EmbedBuilder()
          .setTitle("📌 Sticky Message")
          .setDescription(stickyData.text)
          .setColor("#e91e63");

        const newMsg = await message.channel.send({ embeds: [stickyEmbed] });

        stickyMessages.set(message.channel.id, {
          text: stickyData.text,
          messageId: newMsg.id
        });
      } catch (err) {
        console.error("Error handling sticky message:", err);
      }
    }
  }
  
  if (message.content === "!rules") {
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
  }

  if (message.content === "!map") {
    const mapEmbed = new EmbedBuilder()
      .setTitle("🗺️ City Map")
      .setDescription("This is the full Oulsen SatMap used in the city.")
      .setImage(MAP_URL)
      .setColor("#2ecc71")
      .setTimestamp()
      .setFooter({ text: "Map Viewer" });

    await message.channel.send({ embeds: [mapEmbed] });
  }

  if (message.content.startsWith("!postal ")) {
    const code = message.content.slice(8).trim().padStart(3, "0");
    let postal = postals.find((p) => p.code === code);
    
    if (!postal) {
      postal = postals.find((p) => p.code.startsWith(code));
    }

    if (postal) {
      const postalEmbed = new EmbedBuilder()
        .setTitle(`📍 Postal ${postal.code}`)
        .addFields(
          {
            name: "Coordinates",
            value: `**X:** \`${postal.x}\`\n**Y:** \`${postal.y}\``,
            inline: true,
          },
          {
            name: "Tips",
            value:
              "• Share this postal in-game for callouts.\n" +
              "• Use the map below to get your bearings.\n" +
              "• Good for LEO, EMS, and dispatch roleplay.",
          }
        )
        .setImage(MAP_URL)
        .setColor("#2ecc71")
        .setTimestamp()
        .setFooter({ text: "FiveM Map Search" });

      await message.channel.send({ embeds: [postalEmbed] });
    } else {
      const errorEmbed = new EmbedBuilder()
        .setTitle("❌ Postal Not Found")
        .setDescription(`Could not find postal code **${code}**`)
        .setColor("#e74c3c")
        .setTimestamp()
        .setFooter({ text: "DizBot" });

      await message.channel.send({ embeds: [errorEmbed] });
    }
  }

  if (message.content === "!serverinfo") {
    const { guild } = message;
    if (!guild) return;

    const serverEmbed = new EmbedBuilder()
      .setTitle("📊 Server Information")
      .addFields(
        { name: "Server Name", value: guild.name, inline: true },
        { name: "Members", value: `${guild.memberCount}`, inline: true },
        { name: "Roles", value: `${guild.roles.cache.size}`, inline: true },
        { name: "Channels", value: `${guild.channels.cache.size}`, inline: true },
        { name: "Created On", value: `<t:${Math.floor(guild.createdTimestamp / 1000)}:D>` }
      )
      .setColor("#3498db")
      .setTimestamp()
      .setFooter({ text: "Server Info" });

    await message.channel.send({ embeds: [serverEmbed] });
  }

  if (message.content.startsWith("!userinfo")) {
    const target = message.mentions.users.first() || message.author;
    const member = message.guild?.members.cache.get(target.id);
    if (!member) return;

    const userEmbed = new EmbedBuilder()
      .setTitle(`👤 User Info: ${target.username}`)
      .setThumbnail(target.displayAvatarURL({ size: 1024 }))
      .addFields(
        { name: "Username", value: target.username, inline: true },
        { name: "User ID", value: target.id, inline: true },
        { name: "Account Created", value: `<t:${Math.floor(target.createdTimestamp / 1000)}:D>` },
        { name: "Joined Server", value: `<t:${Math.floor(member.joinedTimestamp! / 1000)}:D>` }
      )
      .setColor("#9b59b6")
      .setTimestamp()
      .setFooter({ text: "User Info" });

    await message.channel.send({ embeds: [userEmbed] });
  }

  if (message.content.startsWith("!avatar")) {
    const target = message.mentions.users.first() || message.author;

    const avatarEmbed = new EmbedBuilder()
      .setTitle(`🖼️ Avatar: ${target.username}`)
      .setImage(target.displayAvatarURL({ size: 2048, extension: "png" }))
      .setColor("#e67e22")
      .setTimestamp()
      .setFooter({ text: "Avatar Viewer" });

    await message.channel.send({ embeds: [avatarEmbed] });
  }

  if (message.content === "!fact") {
    const fact = funFacts[Math.floor(Math.random() * funFacts.length)];

    const factEmbed = new EmbedBuilder()
      .setTitle("💡 Fun Fact")
      .setDescription(fact)
      .setColor("#2ecc71")
      .setTimestamp();

    await message.channel.send({ embeds: [factEmbed] });
  }

  if (message.content === "!quote") {
    const quote = quotes[Math.floor(Math.random() * quotes.length)];

    const quoteEmbed = new EmbedBuilder()
      .setTitle("📜 Inspirational Quote")
      .setDescription(quote)
      .setColor("#f1c40f")
      .setTimestamp();

    await message.channel.send({ embeds: [quoteEmbed] });
  }

  if (message.content.startsWith("!purge user")) {
    if (!message.member?.permissions.has("ManageMessages")) {
      return message.reply("You do not have permission to use this command.");
    }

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
  }

  if (message.content === "!purge bots") {
    if (!message.member?.permissions.has("ManageMessages")) {
      return message.reply("You do not have permission to use this command.");
    }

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
  }

  if (message.content === "!purge images") {
    if (!message.member?.permissions.has("ManageMessages")) {
      return message.reply("You do not have permission to use this command.");
    }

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
  }

  if (message.content.startsWith("!purge") && !message.content.startsWith("!purge user") && !message.content.startsWith("!purge bots") && !message.content.startsWith("!purge images")) {
    if (!message.member?.permissions.has("ManageMessages")) {
      return message.reply("You do not have permission to use this command.");
    }

    const args = message.content.split(" ");
    let amount = parseInt(args[1]);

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
      await message.reply("I could not delete messages (messages older than 14 days cannot be deleted).");
    }
  }

  if (message.content === "!meme") {
    try {
      const response = await fetch(funMemesApiUrl);
      const data = await response.json() as any;

      const memeEmbed = new EmbedBuilder()
        .setTitle(data.title || "Random Meme")
        .setURL(data.postLink || "https://reddit.com")
        .setImage(data.url)
        .setFooter({ text: data.subreddit ? `From r/${data.subreddit}` : "Meme" })
        .setColor("#ff9ff3")
        .setTimestamp();

      await message.channel.send({ embeds: [memeEmbed] });
    } catch (err) {
      console.error(err);
      await message.reply("I couldn't fetch a meme right now. Try again later.");
    }
  }

  if (message.content.startsWith("!log ")) {
    const logChannelName = "logs";

    if (!message.member?.permissions.has("ManageMessages") && !message.member?.permissions.has("Administrator")) {
      return message.reply("You do not have permission to use this command.");
    }

    const logText = message.content.slice("!log ".length).trim();
    if (!logText) {
      return message.reply("Usage: `!log <details>`");
    }

    const logChannel = message.guild?.channels.cache.find(
      (ch) => ch.name === logChannelName && ch.isTextBased()
    ) as TextChannel | undefined;

    if (!logChannel) {
      return message.reply(`I couldn't find a #${logChannelName} channel.`);
    }

    const logEmbed = new EmbedBuilder()
      .setTitle("📝 Moderation Log")
      .addFields(
        { name: "Staff", value: `${message.author.tag}`, inline: true },
        { name: "Channel", value: `${message.channel}`, inline: true },
        { name: "Details", value: logText }
      )
      .setColor("#95a5a6")
      .setTimestamp();

    await logChannel.send({ embeds: [logEmbed] });
    await message.reply("Logged this action to the logs channel.");
  }

  if (message.content.startsWith("!remindme")) {
    const args = message.content.split(" ").slice(1);
    if (args.length < 2) {
      return message.reply("Usage: `!remindme <time> <message>`\nExample: `!remindme 10m restart the server`");
    }

    const timeArg = args[0];
    const reminderText = args.slice(1).join(" ");

    const match = timeArg.match(/^(\d+)([smh])$/i);
    if (!match) {
      return message.reply("Invalid time format. Use formats like `10s`, `5m`, or `1h`.");
    }

    const amount = parseInt(match[1], 10);
    const unit = match[2].toLowerCase();

    let ms = 0;
    if (unit === "s") ms = amount * 1000;
    if (unit === "m") ms = amount * 60 * 1000;
    if (unit === "h") ms = amount * 60 * 60 * 1000;

    if (ms <= 0 || ms > 24 * 60 * 60 * 1000) {
      return message.reply("Time must be between 1 second and 24 hours.");
    }

    await message.reply(`Okay, I'll remind you in **${timeArg}**: \`${reminderText}\``);

    setTimeout(async () => {
      try {
        await message.author.send(`Reminder from **${message.guild?.name || "the server"}**:\n> ${reminderText}`);
      } catch {
        try {
          await message.channel.send(`${message.author}, reminder: ${reminderText}`);
        } catch (err) {
          console.error("Failed to send reminder:", err);
        }
      }
    }, ms);
  }

  if (message.content === "!coinflip") {
    const result = Math.random() < 0.5 ? "Heads" : "Tails";

    const coinflipEmbed = new EmbedBuilder()
      .setTitle("🪙 Coin Flip")
      .setDescription(`The coin landed on **${result}**!`)
      .setColor("#f39c12")
      .setTimestamp();

    await message.channel.send({ embeds: [coinflipEmbed] });
  }

  if (message.content.startsWith("!rps")) {
    const args = message.content.split(" ").slice(1);
    const choice = (args[0] || "").toLowerCase();

    const validChoices = ["rock", "paper", "scissors"];
    if (!validChoices.includes(choice)) {
      return message.reply("Usage: `!rps <rock|paper|scissors>`");
    }

    const botChoice = validChoices[Math.floor(Math.random() * validChoices.length)];

    let resultText = "";
    if (choice === botChoice) {
      resultText = "It's a **draw**!";
    } else if (
      (choice === "rock" && botChoice === "scissors") ||
      (choice === "paper" && botChoice === "rock") ||
      (choice === "scissors" && botChoice === "paper")
    ) {
      resultText = "You **win**! 🎉";
    } else {
      resultText = "You **lose**! 😢";
    }

    const rpsEmbed = new EmbedBuilder()
      .setTitle("🪨 Rock • 📄 Paper • ✂️ Scissors")
      .addFields(
        { name: "Your choice", value: choice, inline: true },
        { name: "My choice", value: botChoice, inline: true },
        { name: "Result", value: resultText }
      )
      .setColor("#8e44ad")
      .setTimestamp();

    await message.channel.send({ embeds: [rpsEmbed] });
  }

  if (message.content.startsWith("!guess")) {
    const args = message.content.split(" ").slice(1);
    const guess = parseInt(args[0], 10);

    if (isNaN(guess) || guess < 1 || guess > 100) {
      return message.reply("Usage: `!guess <number between 1 and 100>`");
    }

    const secret = Math.floor(Math.random() * 100) + 1;

    let resultText = "";
    if (guess === secret) {
      resultText = "🎉 You guessed it exactly!";
    } else {
      resultText = `Nope! I was thinking of **${secret}**.`;
    }

    const guessEmbed = new EmbedBuilder()
      .setTitle("🔢 Guess the Number")
      .setDescription(resultText)
      .addFields({ name: "Your guess", value: `${guess}`, inline: true })
      .setColor("#1abc9c")
      .setTimestamp();

    await message.channel.send({ embeds: [guessEmbed] });
  }

  if (message.content.startsWith("!sticky ")) {
    if (!message.member?.permissions.has("ManageChannels") && !message.member?.permissions.has("Administrator")) {
      return message.reply("You do not have permission to set a sticky message.");
    }

    const stickyText = message.content.slice("!sticky ".length).trim();
    if (!stickyText) {
      return message.reply("Usage: `!sticky <message>`");
    }

    const existing = stickyMessages.get(message.channel.id);
    if (existing && existing.messageId) {
      const oldMsg = await message.channel.messages.fetch(existing.messageId).catch(() => null);
      if (oldMsg) await oldMsg.delete().catch(() => null);
    }

    const stickyEmbed = new EmbedBuilder()
      .setTitle("📌 Sticky Message")
      .setDescription(stickyText)
      .setColor("#e91e63");

    const stickyMsg = await message.channel.send({ embeds: [stickyEmbed] });

    stickyMessages.set(message.channel.id, {
      text: stickyText,
      messageId: stickyMsg.id
    });

    await message.reply("Sticky message set for this channel.");
  }

  if (message.content === "!unsticky") {
    if (!message.member?.permissions.has("ManageChannels") && !message.member?.permissions.has("Administrator")) {
      return message.reply("You do not have permission to remove a sticky message.");
    }

    const existing = stickyMessages.get(message.channel.id);
    if (!existing) {
      return message.reply("There is no sticky message set for this channel.");
    }

    if (existing.messageId) {
      const oldMsg = await message.channel.messages.fetch(existing.messageId).catch(() => null);
      if (oldMsg) await oldMsg.delete().catch(() => null);
    }

    stickyMessages.delete(message.channel.id);
    await message.reply("Sticky message removed for this channel.");
  }
});
