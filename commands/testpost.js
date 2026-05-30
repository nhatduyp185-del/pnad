const post = require("./post");

module.exports = {
  name: "testpost",

  async execute(message, args) {
    // fake message clone nhẹ (không phá permission gốc)
    const fakeMessage = Object.assign(Object.create(message), {
      member: message.member,
      guild: message.guild,
      author: message.author,
      content: message.content,
    });

    await post.execute(fakeMessage, args);
  },
};