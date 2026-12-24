import { Router } from 'express';
import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import { OAuth2Client } from 'google-auth-library';
import { UserModel } from '../models/User.js';
import {
  requireAuth,
  signToken,
  type AuthenticatedRequest,
} from '../middleware/auth.js';

const router = Router();

function toClientUser(u: {
  _id: unknown;
  name: string;
  email: string;
  phone: string;
  role: 'customer' | 'admin';
  preferredFamily: string;
  street: string;
  city: string;
  postcode: string;
  avatar?: string;
  savedPerfumes?: string[];
}) {
  return {
    id: String(u._id),
    name: u.name,
    email: u.email,
    phone: u.phone,
    role: u.role,
    preferredFamily: u.preferredFamily,
    street: u.street,
    city: u.city,
    postcode: u.postcode,
    avatar: u.avatar ?? '',
    savedPerfumes: u.savedPerfumes ?? [],
  };
}

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, phone, password } = req.body as {
      name?: string;
      email?: string;
      phone?: string;
      password?: string;
    };

    if (!name?.trim() || !email?.trim() || !password || password.length < 6) {
      res.status(400).json({
        error: 'Name, valid email, and password (min 6 characters) are required.',
      });
      return;
    }

    const cleanEmail = email.trim().toLowerCase();
    const existing = await UserModel.findOne({ email: cleanEmail });
    if (existing) {
      res
        .status(409)
        .json({ error: 'An account with this email already exists.' });
      return;
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const created = await UserModel.create({
      name: name.trim(),
      email: cleanEmail,
      passwordHash,
      phone: phone?.trim() || '+94 77 000 0000',
      role: 'customer',
      joinedDate: new Date().toLocaleDateString('en-GB', {
        month: 'short',
        year: 'numeric',
      }),
    });

    const token = signToken({
      userId: String(created._id),
      email: created.email,
      role: created.role,
    });

    res.status(201).json({ token, user: toClientUser(created) });
  } catch (err) {
    console.error('[AUTH REGISTER]', err);
    res.status(500).json({ error: 'Registration failed.' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body as {
      email?: string;
      password?: string;
    };

    if (!email?.trim() || !password) {
      res.status(400).json({ error: 'Email and password are required.' });
      return;
    }

    const cleanEmail = email.trim().toLowerCase();
    const user = await UserModel.findOne({ email: cleanEmail });

    if (!user) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    const token = signToken({
      userId: String(user._id),
      email: user.email,
      role: user.role,
    });

    res.json({ token, user: toClientUser(user) });
  } catch (err) {
    console.error('[AUTH LOGIN]', err);
    res.status(500).json({ error: 'Login failed.' });
  }
});

// POST /api/auth/google
router.post('/google', async (req, res) => {
  try {
    const { credential, accessToken } = req.body as {
      credential?: string;
      accessToken?: string;
    };
    const googleClientId = process.env.GOOGLE_CLIENT_ID;

    if (!credential && !accessToken) {
      res.status(400).json({ error: 'Google token is required.' });
      return;
    }

    let googleEmail: string | undefined;
    let googleName: string | undefined;
    let googleSub: string | undefined;
    let googlePicture: string | undefined;

    if (accessToken) {
      const userInfoRes = await fetch(
        'https://www.googleapis.com/oauth2/v3/userinfo',
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        }
      );
      if (!userInfoRes.ok) {
        res.status(401).json({ error: 'Invalid Google access token.' });
        return;
      }
      const info = (await userInfoRes.json()) as {
        sub?: string;
        name?: string;
        email?: string;
        picture?: string;
      };
      googleEmail = info.email;
      googleName = info.name;
      googleSub = info.sub;
      googlePicture = info.picture;
    } else if (credential) {
      if (!googleClientId) {
        res
          .status(500)
          .json({ error: 'Google Auth is not configured on the server.' });
        return;
      }
      const client = new OAuth2Client(googleClientId);
      const ticket = await client.verifyIdToken({
        idToken: credential,
        audience: googleClientId,
      });
      const payload = ticket.getPayload();
      googleEmail = payload?.email;
      googleName = payload?.name;
      googleSub = payload?.sub;
      googlePicture = payload?.picture;
    }

    if (!googleEmail) {
      res.status(401).json({ error: 'Could not verify Google account email.' });
      return;
    }

    const cleanEmail = googleEmail.trim().toLowerCase();
    let user = await UserModel.findOne({ email: cleanEmail });

    if (!user) {
      const randomPasswordHash = await bcrypt.hash(
        crypto.randomBytes(24).toString('hex'),
        10
      );
      user = await UserModel.create({
        name: googleName || cleanEmail.split('@')[0],
        email: cleanEmail,
        passwordHash: randomPasswordHash,
        phone: '+94 77 000 0000',
        role: 'customer',
        googleId: googleSub || '',
        avatar: googlePicture || '',
        joinedDate: new Date().toLocaleDateString('en-GB', {
          month: 'short',
          year: 'numeric',
        }),
      });
    } else if (!user.googleId || (!user.avatar && googlePicture)) {
      user.googleId = user.googleId || googleSub || '';
      user.avatar = user.avatar || googlePicture || '';
      await user.save();
    }

    const token = signToken({
      userId: String(user._id),
      email: user.email,
      role: user.role,
    });

    res.json({ token, user: toClientUser(user) });
  } catch (err) {
    console.error('[AUTH GOOGLE]', err);
    res.status(401).json({ error: 'Google sign-in verification failed.' });
  }
});

// GET /api/auth/me
router.get('/me', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const user = await UserModel.findById(req.auth?.userId);
    if (!user) {
      res.status(404).json({ error: 'User not found.' });
      return;
    }
    res.json({ user: toClientUser(user) });
  } catch {
    res.status(500).json({ error: 'Failed to load profile.' });
  }
});

// PUT /api/auth/profile
router.put('/profile', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const { name, phone, preferredFamily, street, city, postcode, avatar } =
      req.body;
    const updated = await UserModel.findByIdAndUpdate(
      req.auth?.userId,
      {
        ...(name ? { name } : {}),
        ...(phone ? { phone } : {}),
        ...(preferredFamily ? { preferredFamily } : {}),
        ...(street !== undefined ? { street } : {}),
        ...(city !== undefined ? { city } : {}),
        ...(postcode !== undefined ? { postcode } : {}),
        ...(avatar !== undefined ? { avatar } : {}),
        address: [street, city].filter(Boolean).join(', '),
      },
      { new: true }
    );
    if (!updated) {
      res.status(404).json({ error: 'User not found.' });
      return;
    }
    res.json({ user: toClientUser(updated) });
  } catch {
    res.status(500).json({ error: 'Failed to update profile.' });
  }
});

// POST /api/auth/saved-perfumes/:slug (Toggle Saved Perfume in MongoDB)
router.post(
  '/saved-perfumes/:slug',
  requireAuth,
  async (req: AuthenticatedRequest, res) => {
    try {
      const slug = String(req.params.slug || '').trim();
      if (!slug) {
        res.status(400).json({ error: 'Perfume slug is required.' });
        return;
      }

      const user = await UserModel.findById(req.auth?.userId);
      if (!user) {
        res.status(404).json({ error: 'User not found.' });
        return;
      }

      const current = user.savedPerfumes ?? [];
      const exists = current.includes(slug);
      user.savedPerfumes = exists
        ? current.filter((s) => s !== slug)
        : [slug, ...current];
      await user.save();

      res.json({
        saved: !exists,
        savedPerfumes: user.savedPerfumes,
        user: toClientUser(user),
      });
    } catch (err) {
      console.error('[SAVED PERFUMES]', err);
      res.status(500).json({ error: 'Failed to update saved perfumes.' });
    }
  }
);

export default router;
