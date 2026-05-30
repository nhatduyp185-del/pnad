const config = require("../config");
const { addPartner, addPending } = require("../core/partnerManager");

const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");

module.exports = {
  name: "post",

  async execute(message, args) {
    const invite = args[0];

    if (!invite) return message.reply("❌ Provide invite link");

    const isAdmin = message.member.permissions.has("Administrator");

    // ================= ADMIN =================
    if (isAdmin) {
      const channel = message.guild.channels.cache.get(config.partnerChannelId);
      const role = message.guild.roles.cache.get(config.partnerRoleId);

      if (!channel) return message.reply("❌ Partner channel not found");

      await channel.send({
        content: `
🤝 **NEW PARTNER**

🔗 Invite: ${invite}
👑 Representative: <@${message.author.id}>
🏷️ Partner Role: ||${role ? `<@&${role.id}>` : "No role set"}||
📌 Server: **${message.guild.name}**
        `,
      });

      addPartner({
        name: message.guild.name,
        invite,
      });

      return message.reply("✅ Posted immediately");
    }

    // ================= USER => PENDING =================
    const pending = addPending({
      invite,
      guildName: message.guild.name,
      userId: message.author.id,
      userTag: message.author.tag,
    });

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId(`approve_${pending.id}`)
        .setLabel("Approve")
        .setStyle(ButtonStyle.Success),

      new ButtonBuilder()
        .setCustomId(`reject_${pending.id}`)
        .setLabel("Reject")
        .setStyle(ButtonStyle.Danger)
    );

    const owner = await message.guild.fetchOwner();

    const content = `
📩 **PARTNER REQUEST**

ID: ${pending.id}
User: ${message.author.tag}
Server: ${message.guild.name}
Invite: ${invite}
    `;

    // CHỈ DM OWNER
    await owner.send({
      content,
      components: [row],
    }).catch(() => {});

    return message.reply("📩 Sent to server owner for approval.");
  },
};