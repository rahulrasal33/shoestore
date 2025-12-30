const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const OTP = require('../models/OTP');
const generateToken = require('../utils/generateToken');
const { sendOtpEmail } = require('../utils/email');
const { nanoid } = require('nanoid');

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password, phone } = req.body;

  const userExists = await User.findOne({ email });

  if (userExists) {
    res.status(400);
    throw new Error('User already exists');
  }
  
  if (phone) { // Check if phone is provided and if it already exists
    const phoneExists = await User.findOne({ phone });
    if (phoneExists) {
      res.status(400);
      throw new Error('Phone number already registered');
    }
  }

  const user = await User.create({
    name,
    email,
    passwordHash: password, // password will be hashed by pre-save hook
    phone: phone || undefined, // Save phone if provided, otherwise leave undefined
  });

  if (user) {
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isVerified: user.isVerified,
      isAdmin: user.isAdmin,
      phone: user.phone,
      token: generateToken(user._id),
    });
  } else {
    res.status(400);
    throw new Error('Invalid user data');
  }
});

// @desc    Auth user & get token (Login with password)
// @route   POST /api/auth/login
// @access  Public
const authUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isVerified: user.isVerified,
      isAdmin: user.isAdmin,
      token: generateToken(user._id),
    });
  } else {
    res.status(401);
    throw new Error('Invalid email or password');
  }
});

// @desc    Request OTP for login/verification
// @route   POST /api/auth/request-otp
// @access  Public
const requestOtp = asyncHandler(async (req, res) => {
  const { email, phone } = req.body;

  let user;
  if (email) {
    user = await User.findOne({ email });
  } else if (phone) {
    user = await User.findOne({ phone });
  } else {
    res.status(400);
    throw new Error('Email or Phone number is required');
  }

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  // Generate 6-digit OTP
  const otpCode = nanoid(6); // nanoid generates alphanumeric, could use custom function for digits only

  // Set OTP expiry (e.g., 5 minutes)
  const expiresAt = new Date(Date.now() + (process.env.OTP_EXPIRE_MINUTES || 5) * 60 * 1000);

  // Save OTP to DB, replacing any existing OTP for this user, linked to user's email
  await OTP.findOneAndUpdate(
    { userEmail: user.email }, // Always link to email for now as OTP is email-based
    { otpCode, expiresAt },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  // Send OTP via email (SMS integration would go here if available)
  await sendOtpEmail(user.email, otpCode);

  res.json({ message: 'OTP sent to your email' });
});

// @desc    Verify OTP and log in user
// @route   POST /api/auth/verify-otp
// @access  Public
const verifyOtp = asyncHandler(async (req, res) => {
  const { email, otpCode } = req.body;

  const otpRecord = await OTP.findOne({ userEmail: email, otpCode });

  if (!otpRecord) {
    res.status(400);
    throw new Error('Invalid OTP');
  }

  if (otpRecord.expiresAt < new Date()) {
    res.status(400);
    throw new Error('OTP expired');
  }

  const user = await User.findOne({ email });
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  // Mark user as verified if not already
  if (!user.isVerified) {
    user.isVerified = true;
    await user.save();
  }

  // Remove OTP from DB after successful verification
  await OTP.deleteOne({ _id: otpRecord._id });

  res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    isVerified: user.isVerified,
    isAdmin: user.isAdmin,
    token: generateToken(user._id),
  });
});

module.exports = { registerUser, authUser, requestOtp, verifyOtp };
