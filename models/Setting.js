const mongoose = require('mongoose');

const SettingSchema = new mongoose.Schema({
  heroBackground: {
    type: String, // Base64 encoded image
  },
}, { timestamps: true });

const Setting = mongoose.model('Setting', SettingSchema);

module.exports = Setting;
