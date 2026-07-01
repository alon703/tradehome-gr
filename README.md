# TradeHome — Αλλάζω Σπίτι
**Property trade-in platform for Athens, Greece**

---

## 🚀 Deploy in 5 steps

### Step 1 — Upload to GitHub
1. Go to github.com → click **New repository**
2. Name it: `tradehome-gr`
3. Click **Create repository**
4. Upload all files from this folder (drag & drop)

### Step 2 — Connect to Vercel
1. Go to vercel.com → **Add New Project**
2. Click **Import Git Repository** → select `tradehome-gr`
3. Framework: **Next.js** (auto-detected)
4. Click **Deploy**
5. Done — your site is live in ~2 minutes!

### Step 3 — Connect your domain
1. In Vercel → Project Settings → Domains
2. Add: `tradehome.gr` or `allazospiti.gr`
3. Follow DNS instructions (point to Vercel)

---

## 📁 Project structure

```
tradehome/
├── pages/
│   ├── index.js      ← Landing page
│   ├── apply.js      ← Application form (Free/Boost/VIP)
│   ├── status.js     ← Client status tracker
│   ├── catalog.js    ← Property listings
│   └── admin.js      ← Admin approval dashboard
├── components/
│   └── Navbar.js
├── styles/
│   └── globals.css
├── package.json
└── tailwind.config.js
```

---

## 💰 Revenue model

| Plan  | Upfront | Closing fee | Review SLA |
|-------|---------|-------------|------------|
| Free  | €0      | 1.5%        | 24 hours   |
| Boost | €49     | 1.2%        | 4 hours    |
| VIP   | €149    | 1.0%        | 1 hour     |

---

## 🔧 Local development

```bash
npm install
npm run dev
# Open http://localhost:3000
```

---

## 📧 Next steps to add
- [ ] Supabase database (store applications)
- [ ] Email notifications (Resend.com)
- [ ] Stripe payment (Boost/VIP plans)
- [ ] Google Maps on property pages
- [ ] Admin email alerts on new application

Built with Next.js 14 + Tailwind CSS + Vercel
