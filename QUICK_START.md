# 🚀 QUICK START GUIDE

## Get Running in 3 Commands

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open http://localhost:3000
```

## Deploy to Vercel in 5 Steps

### ⚡ Fastest Way (2 minutes):

1. **Push to GitHub**
   - Create new repo on GitHub
   - Push your code

2. **Go to Vercel.com**
   - Sign in with GitHub

3. **Click "Import Project"**
   - Select your repo

4. **Click "Deploy"**
   - Everything is auto-configured!

5. **Done!** 🎉
   - Share your URL

---

## 📁 Project Structure

```
rose-proposal/
├── app/
│   ├── page.tsx           → Main proposal page (Yes/No buttons)
│   ├── rose/
│   │   └── page.tsx       → Rose animation page
│   ├── layout.tsx         → Root layout
│   └── globals.css        → Styles
├── package.json           → Dependencies
├── tailwind.config.ts     → Tailwind config
├── tsconfig.json          → TypeScript config
└── next.config.js         → Next.js config
```

---

## 🎨 How It Works

### Page 1 (`/`)
- Shows "Should we continue?"
- **YES button**: Grows bigger with each No attempt
- **NO button**: Runs away when you try to click it
- Click YES → Goes to rose page

### Page 2 (`/rose`)
1. Rose bud appears
2. Blooms over 2 seconds
3. Floats upward
4. Message fades in: "Happy Rose Day 🌹"

---

## 💻 Build Commands

```bash
# Development (hot reload)
npm run dev

# Production build (test before deploy)
npm run build

# Run production locally
npm run start

# Lint code
npm run lint
```

---

## ✨ Features

✅ Fully responsive (mobile & desktop)
✅ Playful interactive buttons
✅ Beautiful CSS/SVG animations
✅ No external dependencies for animations
✅ Production-ready
✅ TypeScript for type safety
✅ Tailwind CSS for styling
✅ Next.js 14 App Router

---

## 🔧 Customization

Want to change the text?

**Main page**: Edit `app/page.tsx`
```tsx
<h1>Should we continue?</h1>
// Change to your custom question
```

**Rose page**: Edit `app/rose/page.tsx`
```tsx
<h1>Happy Rose Day</h1>
// Change to your custom message
```

**Colors**: Edit `tailwind.config.ts`

---

## 📱 Testing Checklist

Before deploying:
- [ ] Test on desktop browser
- [ ] Test on mobile browser
- [ ] Try clicking NO button multiple times
- [ ] Verify YES button grows
- [ ] Check rose animation plays smoothly
- [ ] Read final message

---

## 🎯 Vercel Deploy (No GitHub)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production
vercel --prod
```

---

## 🆘 Troubleshooting

**Build fails?**
- Run `npm install` first
- Try `npm run build` locally
- Check Node.js version (14+)

**Animations choppy?**
- Clear browser cache
- Try different browser
- Check device performance

**NO button not moving?**
- Works on hover (desktop)
- Works on touch (mobile)
- Ensure JavaScript is enabled

---

## 📊 Tech Stack

- Next.js 14
- React 18
- TypeScript 5
- Tailwind CSS 3
- Pure CSS Animations

**Zero runtime dependencies** for animations = Super fast! ⚡

---

## 💝 Final Notes

- Share the Vercel URL with your special someone
- Site loads in under 1 second
- Works on all modern browsers
- Fully optimized for mobile
- No tracking or analytics by default

**Make it special!** 🌹

---

Need help? Check:
- `README.md` - Full documentation
- `DEPLOYMENT.md` - Detailed deployment guide
- [Next.js Docs](https://nextjs.org/docs)
- [Vercel Docs](https://vercel.com/docs)
