# Janani Kuppuraj — Developer Portfolio

A premium developer portfolio built with React, Vite, Tailwind CSS, and Framer Motion. Features a dark + neon theme with glassmorphism effects, smooth animations, GitHub API integration, working contact form (EmailJS), and fully responsive design.

## Tech Stack

- **React 18** — UI Library
- **Vite 5** — Build tool
- **Tailwind CSS 3** — Utility-first CSS
- **Framer Motion** — Animations
- **EmailJS** — Contact form emails (no backend needed)
- **GitHub API** — Live repo fetching
- **React Icons** — Icon library

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

```bash
git clone <your-repo-url>
cd developer-portfolio
npm install
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Setting Up the Contact Form (EmailJS)

The contact form uses [EmailJS](https://www.emailjs.com/) to send emails directly from the browser — **no backend server needed**. Follow these steps to set it up:

### Step 1: Create an EmailJS Account

1. Go to [emailjs.com](https://www.emailjs.com/) and sign up (free tier = 200 emails/month)

### Step 2: Add an Email Service

1. Go to **Email Services** in the dashboard
2. Click **Add New Service**
3. Choose **Gmail** (or your preferred provider)
4. Connect your Gmail account (`jananikuppuraj@gmail.com`)
5. Click **Create Service**
6. Copy the **Service ID** (e.g., `service_abc123`)

### Step 3: Create an Email Template

1. Go to **Email Templates** → **Create New Template**
2. Set up your template like this:

   - **Subject:** `New Portfolio Message from {{from_name}}`
   - **Content:**
     ```
     Name: {{from_name}}
     Email: {{from_email}}

     Message:
     {{message}}
     ```
   - **To Email:** `jananikuppuraj@gmail.com`
   - **Reply To:** `{{from_email}}`

3. Click **Save**
4. Copy the **Template ID** (e.g., `template_xyz789`)

### Step 4: Get Your Public Key

1. Go to **Account** → **API Keys**
2. Copy your **Public Key** (e.g., `user_AbCdEfGh123`)

### Step 5: Update the Code

Open `src/components/ContactSection.jsx` and replace the placeholder values at the top:

```javascript
const EMAILJS_SERVICE_ID = 'service_abc123';    // Your Service ID
const EMAILJS_TEMPLATE_ID = 'template_xyz789';  // Your Template ID
const EMAILJS_PUBLIC_KEY = 'user_AbCdEfGh123';  // Your Public Key
```

That's it! The contact form will now send real emails to your inbox.

## Resume Download

Place your resume PDF at:

```
public/Janani_Kuppuraj_Resume.pdf
```

The download buttons in the Hero section and Navbar will automatically link to it.

## Deploy on Vercel

### Option 1: Vercel CLI

```bash
npm i -g vercel
vercel
```

### Option 2: Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click **"New Project"**
4. Import your GitHub repository
5. Vercel auto-detects Vite — no config needed
6. Click **"Deploy"**

## Project Structure

```
developer-portfolio/
├── public/
│   ├── vite.svg
│   └── Janani_Kuppuraj_Resume.pdf
├── src/
│   ├── hooks/
│   │   └── useAnimations.js
│   ├── components/
│   │   ├── ParticleBackground.jsx
│   │   ├── ScrollProgress.jsx
│   │   ├── SectionDivider.jsx
│   │   ├── Navbar.jsx
│   │   ├── HeroSection.jsx
│   │   ├── AboutSection.jsx
│   │   ├── SkillsSection.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── ExperienceSection.jsx
│   │   ├── AchievementsSection.jsx
│   │   ├── GitHubRepos.jsx
│   │   ├── ContactSection.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── package.json
└── README.md
```

## License

MIT
