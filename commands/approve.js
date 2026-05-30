const config = require("../config");

module.exports = {
    name: "approve",

    async execute(message) {
        if (!message.member.permissions.has("Administrator")) {
            return message.reply("🚫 No permission");
        }

        const log = message.guild.channels.cache.find(
            c => c.name === config.logChannel
        );

        if (log) {
            log.send(`✅ Partner approved by ${message.author.tag}`);
        }

        message.reply("✅ Approved");
    }
};