require("dotenv").config();
const fs = require("fs");
// const { Client, GatewayIntentBits, Collection } = require("discord.js");
const { Client, GatewayIntentBits, Collection } = require("discord.js");
const {
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle
} = require("discord.js");
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers
    ]
});

client.commands = new Collection();

// 📦 load commands
const commandFiles = fs.readdirSync("./commands");

for (const file of commandFiles) {
    const cmd = require(`./commands/${file}`);
    client.commands.set(cmd.name, cmd);
}

// ⚙️ message handler
client.on("messageCreate", async (message) => {
    if (message.author.bot) return;

    const prefix = "!";
    if (!message.content.startsWith(prefix)) return;

    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const cmdName = args.shift().toLowerCase();

    const command = client.commands.get(cmdName);
    if (!command) return;

    try {
        command.execute(message, args, client);
    } catch (err) {
        console.log(err);
    }
});
const {
    getPending,
    savePending,
    addPartner
} = require("./core/partnerManager");

// client.on("interactionCreate", async interaction => {

//     if (!interaction.isButton()) return;

//     const [action, id] =
//         interaction.customId.split("_");

//     const pending = getPending();

//     const request =
//         pending.find(x => x.id === id);

//     if (!request) {
//         return interaction.reply({
//             content:
//                 "⚠️ Request already processed.",
//             ephemeral: true
//         });
//     }

//     if (
//         !interaction.member.permissions.has(
//             "Administrator"
//         )
//     ) {
//         return interaction.reply({
//             content:
//                 "🚫 No permission",
//             ephemeral: true
//         });
//     }

//     if (action === "approve") {

//         addPartner({
//             name: request.guildName,
//             invite: request.invite
//         });

//         savePending(
//             pending.filter(
//                 x => x.id !== id
//             )
//         );

//         return interaction.update({
//             content:
//                 `✅ Approved by ${interaction.user.tag}`,
//             components: []
//         });
//     }

//     if (action === "reject") {

//         savePending(
//             pending.filter(
//                 x => x.id !== id
//             )
//         );

//         return interaction.update({
//             content:
//                 `❌ Rejected by ${interaction.user.tag}`,
//             components: []
//         });
//     }

// });
client.on("interactionCreate", async interaction => {

    if (!interaction.isButton()) return;

    const [action, id] =
        interaction.customId.split("_");

    const pending = getPending();

    const request =
        pending.find(x => x.id === id);

    if (!request) {
        return interaction.reply({
            content:
                "⚠️ Request already processed.",
            ephemeral: true
        });
    }

    // Chỉ Owner mới được duyệt
    const ownerId =
        interaction.message.channel.recipientId;

    if (interaction.user.id !== ownerId) {
        return interaction.reply({
            content:
                "🚫 Only the owner can approve.",
            ephemeral: true
        });
    }

    if (action === "approve") {

        const guild =
            client.guilds.cache.first();

        const config =
            require("./config");

        const channel =
            guild.channels.cache.get(
                config.partnerChannelId
            );

        const role =
            guild.roles.cache.get(
                config.partnerRoleId
            );

        if (channel) {
            await channel.send({
                content: `
🤝 **NEW PARTNER**

🔗 Invite: ${request.invite}

👑 Representative: <@${request.userId}>

🏷️ Partner Role: ||${role ? `<@&${role.id}>` : "No role set"}||

📌 Server: **${request.guildName}**
`
            });
        }

        addPartner({
            name: request.guildName,
            invite: request.invite
        });

        savePending(
            pending.filter(
                x => x.id !== id
            )
        );

        return interaction.update({
            content:
                `✅ Approved by ${interaction.user.tag}`,
            components: []
        });
    }

    if (action === "reject") {

        savePending(
            pending.filter(
                x => x.id !== id
            )
        );

        return interaction.update({
            content:
                `❌ Rejected by ${interaction.user.tag}`,
            components: []
        });
    }
});

// ready
client.once("clientReady", () => {
    console.log(`🟢 Logged in as ${client.user.tag}`);
});

client.login(process.env.TOKEN);