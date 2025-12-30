const mongoose = require('mongoose');

const otpSchema = mongoose.Schema(
  {
    userEmail: {
      type: String,
      required: true,
    },
    otpCode: {
      type: String,
      required: true,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const OTP = mongoose.model('OTP', otpSchema);

module.exports = OTP;
