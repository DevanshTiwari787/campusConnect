import express from 'express';
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import Club from './models/Club.js';
import User from './models/User.js';

const router = express.Router();

// JWT helpers
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_change_me';

function signToken(user) {
  return jwt.sign({ uid: user._id, name: user.name, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
}

function authRequired(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = { id: payload.uid, email: payload.email, name: payload.name };
    next();
  } catch (e) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

function getUserIdFromOptionalAuth(req) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return null;
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    return payload.uid;
  } catch (e) {
    return null;
  }
}

// Auth routes
router.post('/auth/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ error: 'Name, email and password are required' });
    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ error: 'Email already in use' });
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, passwordHash });
    const token = signToken(user);
    res.status(201).json({ token, user: { _id: user._id, name: user.name, email: user.email } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Signup failed' });
  }
});

router.post('/auth/signin', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password are required' });
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
    const token = signToken(user);
    res.json({ token, user: { _id: user._id, name: user.name, email: user.email } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Signin failed' });
  }
});

router.get('/auth/me', authRequired, async (req, res) => {
  const user = await User.findById(req.user.id).lean();
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ user: { _id: user._id, name: user.name, email: user.email, joinedClubs: user.joinedClubs } });
});

// GET /api/clubs?userId=...
router.get('/clubs', async (req, res) => {
  try {
    const uid = getUserIdFromOptionalAuth(req);
    const clubs = await Club.find({}).lean();
    let joinedSet = new Set();
    if (uid) {
      const user = await User.findById(uid).lean();
      joinedSet = new Set((user?.joinedClubs || []).map((id) => id.toString()));
    }
    const result = clubs.map((c) => ({ ...c, joined: uid ? joinedSet.has(c._id.toString()) : false }));
    res.json({ userId: uid || null, clubs: result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch clubs' });
  }
});

// GET /api/clubs/:id?userId=...
router.get('/clubs/:id', async (req, res) => {
  try {
    const club = await Club.findById(req.params.id).lean();
    if (!club) return res.status(404).json({ error: 'Club not found' });
    const uid = getUserIdFromOptionalAuth(req);
    let joined = false;
    if (uid) {
      const user = await User.findById(uid).lean();
      joined = (user?.joinedClubs || []).map(String).includes(String(club._id));
    }
    res.json({ userId: uid || null, club: { ...club, joined } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch club' });
  }
});

// POST /api/clubs/:id/join { userId }
router.post('/clubs/:id/join', authRequired, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const club = await Club.findById(id);
    if (!club) return res.status(404).json({ error: 'Club not found' });

    const user = await User.findById(userId);
    const uid = user._id.toString();
    const isAlready = user.joinedClubs.map(String).includes(club._id.toString());

    if (!isAlready) {
      user.joinedClubs.push(club._id);
      await user.save();
    }

    if (!club.members.map(String).includes(uid)) {
      club.members.push(user._id);
      await club.save();
    }

    res.json({ message: 'Joined club', userId: user._id, clubId: club._id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to join club' });
  }
});

// POST /api/clubs/:id/leave { userId }
router.post('/clubs/:id/leave', authRequired, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const club = await Club.findById(id);
    if (!club) return res.status(404).json({ error: 'Club not found' });

    const user = await User.findById(userId);
    user.joinedClubs = user.joinedClubs.filter((cid) => String(cid) !== String(club._id));
    await user.save();

    club.members = club.members.filter((uid) => String(uid) !== String(user._id));
    await club.save();

    res.json({ message: 'Left club', userId: user._id, clubId: club._id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to leave club' });
  }
});

// GET /api/users/:id/clubs - list clubs user joined
router.get('/users/:id/clubs', authRequired, async (req, res) => {
  try {
    if (String(req.params.id) !== String(req.user.id)) return res.status(403).json({ error: 'Forbidden' });
    const user = await User.findById(req.user.id);
    const clubs = await Club.find({ _id: { $in: user.joinedClubs } }).lean();
    res.json({ userId: user._id, clubs });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch user clubs' });
  }
});

export default router;
