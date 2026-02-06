# 🌹 Romantic Proposal Website

A beautiful, interactive romantic proposal website built with Next.js 14, TypeScript, and Tailwind CSS.

## ✨ Features

- **Playful Interaction**: The "No" button moves away when you try to click it
- **Progressive Encouragement**: The "Yes" button grows larger with each "No" attempt
- **Beautiful Rose Animation**: A blooming rose with smooth CSS/SVG animations
- **Fully Responsive**: Perfect on mobile and desktop
- **Production Ready**: Zero configuration needed for deployment

## 🚀 Quick Start

### Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your website.

### Production Build

```bash
# Build for production
npm run build

# Start production server
npm run start
```

## 📦 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: CSS Keyframes & SVG
- **Deployment**: Optimized for Vercel

## 🎨 Features Breakdown

### Page 1: The Question
- Centered elegant question
- Two interactive buttons (Yes/No)
- No button moves on hover/touch
- Yes button grows progressively
- Smooth animations and transitions

### Page 2: Rose Animation
- Rose bud appears
- Blooms into full rose (2s animation)
- Floats upward gracefully
- Romantic message fades in
- Beautiful gradient background

## 📱 Mobile Optimized

- Touch-friendly buttons
- Smooth animations on mobile
- Responsive typography
- Perfect scaling across devices

## 🎯 Project Structure

```
rose-proposal/
├── app/
│   ├── page.tsx          # Main proposal page
│   ├── rose/
│   │   └── page.tsx      # Rose animation page
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── public/               # Static assets (if needed)
├── package.json          # Dependencies
├── tailwind.config.ts    # Tailwind configuration
├── tsconfig.json         # TypeScript configuration
└── next.config.js        # Next.js configuration
```

## 💝 Customization

You can easily customize:
- Colors in `tailwind.config.ts`
- Text content in `page.tsx` files
- Animation timings in the components
- Button behavior and scaling

## 📄 License

MIT - Feel free to use this for your own romantic proposals!

---

Made with 💖
