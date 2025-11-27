import "dotenv/config";
import {
  Client,
  GatewayIntentBits,
  Events,
  Message,
} from "discord.js";

import ping from "./commands/ping.ts";
import rules from "./commands/rules.ts";
import map from "./commands/map.ts";
import fact from "./commands/fact.ts";
import quote from "./commands/quote.ts";
import meme from "./commands/meme.ts";
import coinflip from "./commands/coinflip.ts";
import rps from "./commands/rps.ts";
import guess from "./commands/guess.ts";
import avatar from "./commands/avatar.ts";
import userinfo from "./commands/userinfo.ts";
import serverinfo from "./commands/serverinfo.ts";
import logCmd from "./commands/log.ts";
import remindme from "./commands/remindme.ts";
import purge from "./commands/purge.ts";
import purgeUser from "./commands/purgeUser.ts";
import purgeBots from "./commands/purgeBots.ts";
import purgeImages from "./commands/purgeImages.ts";
import sticky from "./commands/sticky.ts";
import unsticky from "./commands/unsticky.ts";
import eightBall from "./commands/eightBall.ts";
import cat from "./commands/cat.ts";
import dog from "./commands/dog.ts";
import gif from "./commands/gif.ts";
import roast from "./commands/roast.ts";
import motivate from "./commands/motivate.ts";
import announce from "./commands/announce.ts";
import lockdown from "./commands/lockdown.ts";
import slowmode from "./commands/slowmode.ts";
import kick from "./commands/kick.ts";
import ban from "./commands/ban.ts";
import pingrole from "./commands/pingrole.ts";
import roleinfo from "./commands/roleinfo.ts";
import channelinfo from "./commands/channelinfo.ts";
import whois from "./commands/whois.ts";

import { stickyMessages } from "./commands/stickyStore.ts";

const token = process.env.DISCORD_TOKEN;
const prefix = "!";

if (!token) {
  console.error("❌ No DISCORD_TOKEN found. Create a .env file with DISCORD_TOKEN=your_token_here");
  process.exit(1);
}

export interface Command {
  name: string;
  description: string;
  aliases?: string[];
  staffOnly?: boolean;
  execute: (message: Message, args: string[]) => Promise<void>;
}

const commands = new Map<string, Command>();

function registerCommand(cmd: Command) {
  commands.set(cmd.name, cmd);
  if (cmd.aliases) {
    for (const alias of cmd.aliases) {
      commands.set(alias, cmd);
    }
  }
}

const allCommands: Command[] = [
  ping,
  rules,
  map,
  fact,
  quote,
  meme,
  coinflip,
  rps,
  guess,
  avatar,
  userinfo,
  serverinfo,
  logCmd,
  remindme,
  purge,
  purgeUser,
  purgeBots,
  purgeImages,
  sticky,
  unsticky,
  eightBall,
  cat,
  dog,
  gif,
  roast,
  motivate,
  announce,
  lockdown,
  slowmode,
  kick,
  ban,
  pingrole,
  roleinfo,
  channelinfo,
  whois,
];

for (const cmd of allCommands) {
  registerCommand(cmd);
}

// ---- Discord client ----

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
  ],
});

client.once(Events.ClientReady, (readyClient) => {
  console.log(`✅ Logged in as ${readyClient.user.tag}`);
  console.log(`✅ Loaded commands: ${[...new Set(allCommands.map(c => c.name))].join(", ")}`);
});

// Passive sticky-message behavior
client.on(Events.MessageCreate, async (message) => {
  if (message.author.bot) return;

  // Passive sticky re-post
  if (!message.content.startsWith(prefix)) {
    const stickyData = stickyMessages.get(message.channel.id);
    if (stickyData) {
      try {
        if (stickyData.messageId) {
          const oldMsg = await message.channel.messages
            .fetch(stickyData.messageId)
            .catch(() => null);
          if (oldMsg) await oldMsg.delete().catch(() => null);
        }

        const stickyEmbed = stickyData.embedFactory();
        const newMsg = await message.channel.send(stickyEmbed);

        stickyMessages.set(message.channel.id, {
          ...stickyData,
          messageId: newMsg.id,
        });
      } catch (err) {
        console.error("Error handling sticky message:", err);
      }
    }
  }

  // Command handling
  if (!message.content.startsWith(prefix)) return;

  const args = message.content.slice(prefix.length).trim().split(/\s+/);
  const commandName = args.shift()?.toLowerCase();
  if (!commandName) return;

  const command = commands.get(commandName);
  if (!command) return;

  // Simple staff-only check
  if (command.staffOnly) {
    if (
      !message.member ||
      !(
        message.member.permissions.has("ManageMessages") ||
        message.member.permissions.has("Administrator")
      )
    ) {
      await message.reply("You do not have permission to use this command.");
      return;
    }
  }

  try {
    await command.execute(message, args);
  } catch (err) {
    console.error(`Error running command ${commandName}:`, err);
    await message.reply("Something went wrong running that command.");
  }
});

client.login(token);
