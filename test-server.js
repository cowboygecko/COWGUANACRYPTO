import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
app.use(cors());
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve frontend from /public
app.use(express.static(path.join(__dirname, 'public')));

const users = {};

function generateReferralCode(wallet) {
  return 'cowg-' + wallet.slice(-6);
}

app.post('/api/save-user', (req, res) => {
  const { wallet, chain, referredBy, myRefCode } = req.body;
  if (!wallet) return res.status(400).json({ error: 'No wallet address' });

  if (!users[wallet]) {
    users[wallet] = { 
      chain, 
      refCode: myRefCode || generateReferralCode(wallet), 
      referredBy: referredBy || null, 
      referrals: [], 
      joined: Date.now() 
    };
    
    if (referredBy) {
      const referrer = Object.values(users).find(u => u.refCode === referredBy);
      if (referrer) referrer.referrals.push(wallet);
    }
  }
  res.json({ success: true, user: users[wallet] });
});

app.get('/api/user/:wallet', (req, res) => {
  res.json(users[req.params.wallet] || {});
});

app.get('/api/all-users', (req, res) => {
  res.json(users);
});

app.listen(3001, () => {
  console.log('🤠 Cowguana test server running on port 3001');
});