const fs = require("fs");

module.exports = {
    name: "partner",

    async execute(message) {
        const data = JSON.parse(fs.readFileSync("./data/partners.json"));

        if (!data.length) return message.reply("❌ No partners yet");

        const list = data
            .map((p, i) => `**${i + 1}.** ${p.name} - ${p.invite}`)
            .join("\n");

        message.channel.send(`🤝 **PARTNER LIST**\n\n${list}`);
    }
};