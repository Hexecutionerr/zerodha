const { Schema } = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose").default || require("passport-local-mongoose");

const UsersSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
});

UsersSchema.plugin(passportLocalMongoose, { usernameField: "email" });

module.exports = { UsersSchema };
