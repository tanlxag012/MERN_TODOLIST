const mg = require('mongoose');

const UserSchema = new mg.Schema({
    username: {type: String, require: true, unique: true},
    password: {type: String, require: true},
})

module.exports = mg.model("User", UserSchema);