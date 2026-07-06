# 🚀 Antigravity Portfolio Website

Ek modern, premium **React JS** portfolio website jo neon colors, animations, aur glassmorphism design use karta hai.

---

## 🌐 Live Preview

```
npm run dev
```
Phir browser mein open karo: **http://localhost:5173/**

---

## 🛠️ Is Project Mein Kya Kya Use Hua (Tech Stack)

| Tool | Kaam | Version |
|------|------|---------|
| ⚛️ **React JS** | Website ke UI components banane ke liye | v19 |
| ⚡ **Vite** | Fast development server & build tool | v8 |
| 🎨 **Tailwind CSS** | Utility-based CSS styling | v4 |
| 🎬 **Framer Motion** | Smooth animations & transitions | v12 |
| 🔷 **Lucide React** | Beautiful icons library | v1.21 |

---

## 📁 Folder Structure (Kya Kahan Hai)

```
portfolio/
│
├── 📄 index.html              ← Website ka main HTML (entry point)
├── 📄 package.json            ← Project ki dependency list
├── 📄 vite.config.js          ← Vite build tool ka configuration
├── 📄 tailwind.config.js      ← Custom colors, fonts, animations
├── 📄 postcss.config.js       ← CSS processor setup
│
└── 📂 src/
    ├── 📄 main.jsx            ← React app yahan se start hoti hai
    ├── 📄 App.jsx             ← Sab sections ek jagah join hote hain
    ├── 📄 index.css           ← Global styles (colors, scrollbar, fonts)
    │
    └── 📂 components/         ← Sab UI blocks yahan hain
        ├── 🧭 Navbar.jsx          → Top navigation bar
        ├── 🏠 Hero.jsx            → Pehla section - "ANTIGRAVITY" title
        ├── 👤 About.jsx           → About me + stats cards
        ├── 💡 Skills.jsx          → Skills + neon progress bars
        ├── 🗂️ Projects.jsx        → Projects gallery with filters
        ├── 📅 Timeline.jsx        → Career history road-map
        ├── 📬 Contact.jsx         → Contact form + social links
        ├── ✨ ParticleBackground  → Canvas pe flying neon dots
        ├── 🔷 FloatingShapes      → Peeche ke floating blobs
        └── 🖱️ CursorTrail.jsx     → Glowing cursor effect
```

---

## 🎨 Design System (Colors & Fonts)

### Colors
| Naam | Code | Use |
|------|------|-----|
| `dark-void` | `#030014` | Background color |
| `neon-cyan` | `#00f0ff` | Primary accent color |
| `neon-purple` | `#a855f7` | Secondary accent color |
| `neon-pink` | `#ec4899` | Tertiary accent color |

### Fonts
- **Orbitron** → Headings (futuristic look ke liye)
- **Inter** → Body text (clean aur readable)

---

## ⚡ Commands (Kya Kab Run Karna Hai)

```bash
# Pehli baar project setup karna
npm install

# Development server start karna (live reload ke saath)
npm run dev

# Production ke liye build karna
npm run build

# Build preview karna
npm run preview
```

---

## 📄 Har Component Ka Kaam

### 🏠 Hero.jsx
- Sabse pehla section jo dikhta hai
- "ANTIGRAVITY" glowing gradient title
- "Available for Hire" badge with green dot
- "Explore My Work" aur "Let's Connect" buttons

### 👤 About.jsx
- Developer ki short bio
- 3 glassmorphic stat cards:
  - `4+` Years Experience
  - `25+` Completed Projects  
  - `10+` Open Source Contributions

### 💡 Skills.jsx
- 3 categories: **Frontend**, **Backend**, **DevOps**
- Har skill ka percentage progress bar
- Scroll karne pe bars animate hote hain

### 🗂️ Projects.jsx
- Filter tabs: `All` | `Frontend` | `Backend` | `Design`
- Click karne pe projects filter ho jaate hain
- Har card mein: title, description, tech tags, GitHub link

### 📅 Timeline.jsx
- Vertical gradient line (cyan → purple → pink)
- Career highlights cards alternating left-right

### 📬 Contact.jsx
- Name, Email, Message form
- Focus karne pe neon glow borders
- "Send Message" button → success animation
- GitHub, LinkedIn, Twitter social links

---

## 🔧 CSS Architecture

### Glassmorphism Effect (`.glass-panel`)
```css
background: rgba(10, 8, 28, 0.45);   /* Semi-transparent dark background */
backdrop-filter: blur(16px);          /* Background blur effect */
border: 1px solid rgba(255,255,255,0.07); /* Subtle white border */
```

### Gradient Text (`.text-gradient-cyan-purple`)
```css
background: linear-gradient(135deg, #00f0ff 0%, #a855f7 100%);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
```

---

## 🌊 How Animations Work (Framer Motion)

```jsx
// Ye component scroll karne pe fade in + slide up karega
<motion.div
  initial={{ opacity: 0, y: 30 }}   // Shuruwat mein: invisible + neeche
  whileInView={{ opacity: 1, y: 0 }} // Viewport mein aane pe: visible + upar
  viewport={{ once: true }}          // Sirf ek baar animate ho
  transition={{ duration: 0.6 }}     // 0.6 seconds mein
>
  Content yahan
</motion.div>
```

---

## 🎯 How to Customize (Apna Data Dalna)

### 1. Apna Naam Dalna → `Hero.jsx`
```jsx
// Line 71 ke paas ye change karo:
<span className="block text-gradient-cyan-purple">
  APNA_NAAM_YAHAN  // ← Yahan apna naam likho
</span>
```

### 2. Apni Skills → `Skills.jsx`
```jsx
const skillCategories = [
  {
    title: 'Frontend Development',
    skills: [
      { name: 'React / Next.js', level: 95 }, // ← level = 0 to 100
    ],
  },
];
```

### 3. Apne Projects → `Projects.jsx`
```jsx
const projectsData = [
  {
    title: 'Apna Project Name',      // ← Title
    description: 'Description...',   // ← Short info
    category: 'Frontend',            // ← All/Frontend/Backend/Design
    tags: ['React', 'CSS'],          // ← Tech tags
    github: 'https://github.com/...', // ← GitHub link
    live: 'https://yoursite.com',    // ← Live link
  },
];
```

### 4. Apna Email → `Contact.jsx`
```jsx
// Line ke paas ye change karo:
<a href="mailto:TERA_EMAIL@gmail.com">
  TERA_EMAIL@gmail.com
</a>
```

---

## 🐛 Common Problems & Solutions

| Problem | Solution |
|---------|----------|
| `npm install` kaam nahi kiya | Node.js install karo pehle |
| Port already in use | Dusra port use hoga automatically (5174, 5175...) |
| CSS styles nahi dikh rahi | `npm run dev` restart karo |
| Build fail hui | Console mein error message dekho |

---

## 📦 Dependencies Explained

```json
{
  "dependencies": {
    "react": "^19",           // Core React library
    "react-dom": "^19",       // React ko browser mein render karne ke liye
    "framer-motion": "^12",   // Animations ke liye
    "lucide-react": "^1"      // Icons ke liye
  },
  "devDependencies": {
    "vite": "^8",             // Build tool
    "tailwindcss": "^4",      // CSS framework
    "@tailwindcss/postcss": "*", // Tailwind v4 PostCSS plugin
    "postcss": "^8",          // CSS processor
    "autoprefixer": "^10"     // Browser compatibility ke liye
  }
}
```

---

## ✨ Special Effects

- **Particle Canvas** → 60 neon particles jo upar fly karte hain, cursor se door bhaagte hain
- **Aurora Blobs** → Cyan aur purple radial glows background mein pulse karte hain
- **Cursor Trail** → Custom glowing dot + aura jo mouse ke saath chalta hai
- **Custom Scrollbar** → Purple/cyan themed thin scrollbar

---

## 🧒 Explain Like I'm 5 — Bilkul Simple!

Imagine karo tum **LEGO** se ek castle bana rahe ho! 🏰
Castle ek ek **block** se bana hota hai — usi tarah website bhi ek ek **piece** se bani hai!

---

### 🧱 Har Tool Ek Tool Box Ki Tarah Hai

#### ⚛️ React = LEGO Blocks Khud
> Jaise LEGO mein alag alag shapes ke blocks hote hain (square, round, flat)...
> React mein alag alag **sections** hain — Hero, About, Skills, Projects!
> Sab blocks milke **ek badi cheez** bante hain! 🏰

#### ⚡ Vite = Tumhari Super Fast Mummy 🍳
> Normal mummy ko khana banane mein time lagta hai...
> **Super mummy (Vite)** 1 second mein khana ready kar deti hai!
> Tum kuch bhi change karo — website **turant** update ho jaati hai! ✨

#### 🎨 Tailwind CSS = Crayon Box 🖍️
> Jaise drawing mein tum **crayon se color** karte ho...
> Tailwind se hum website ko **color, size, shape** dete hain!
> `bg-blue-500` matlab → neela crayon lagao! 💙

#### 🎬 Framer Motion = Magic Wand 🪄
> Jaise cartoon mein **magic wand** se cheezein appear hoti hain...
> Framer Motion se sections **slowly fade in** hote hain jab tum scroll karte ho!
> *Whoooosh* ✨ — aaya section!

#### 🔷 Lucide React = Sticker Book 📚
> Jaise tumhare paas **stickers** hote hain copy mein (⭐ ❤️ 🌟)...
> Lucide React ek **sticker book** hai jisme bahut saare **icons** hain!
> `<Mail />` sticker lagao → ✉️ aa jaata hai!

---

### 📦 NPM = Amazon Delivery Wala 📦🛵

Jab tumhe naya **toy** chahiye hota hai, tum Amazon se order karte ho...
**NPM** bhi waisa hi hai!

```
npm install  =  "Bhaiya, mujhe ye wala toy chahiye!" 🛵
```

Delivery aati hai aur tumhara tool ready! 🎁

---

### 🏠 Files = Ghar Ke Kamre

```
portfolio/           ← Poora ghar 🏠
│
├── index.html       ← Main darwaza 🚪
├── App.jsx          ← Drawing room (sab rooms yahan se milte hain) 🛋️
│
└── components/      ← Baaki ke saare kamre
    ├── Navbar        ← Ghar ka sign board 🪧
    ├── Hero          ← Pehla room - "Welcome!" 👋
    ├── About         ← Apna room 🛏️
    ├── Skills        ← Study room 📚
    ├── Projects      ← Toy room 🧸
    ├── Timeline      ← Photo album wala room 📷
    └── Contact       ← Telephone room 📞
```

---

### 🔄 Website Kaise Banti Hai?

```
Tum 👦  →  npm run dev  →  Vite 🍳  →  Browser 🌐  →  Website! 🏰
```

1. Tum command type karte ho
2. **Vite** (super fast chef 👨‍🍳) sab cook karta hai
3. Browser mein **tumhara castle** dikh jaata hai! 🏰

---

### ✏️ Kuch Bhi Change Karna = LEGO Block Badalna

> Ek LEGO block uthao → naya wala lagao → castle thoda different dikh jaata hai!
>
> Usi tarah → **Hero.jsx** mein naam badlo → Save karo → Website pe naam change! ✅

---

*Made with ❤️ using React + Vite + Tailwind CSS + Framer Motion*
