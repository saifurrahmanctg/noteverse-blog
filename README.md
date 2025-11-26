# NoteVerse Blog

**NoteVerse** is a modern, minimal, and responsive blogging platform built with **Next.js**, **TailwindCSS**, **DaisyUI**, and **Firebase Authentication**. It allows users to create, manage, and read blog posts with a clean and intuitive interface.

---

## 🚀 Features

- User authentication with **Firebase**
  - Login & Register
  - Google sign-in
- Add, edit, and manage posts
- Fully responsive design for mobile and desktop
- Dark mode support
- Auto-playing testimonial carousel
- Blog post detail pages
- Contact and About Us pages
- Admin dashboard for managing posts (if implemented)
- Tailwind + DaisyUI for beautiful UI
- Swiper carousel for testimonials

---

## 🛠 Tech Stack

- **Frontend:** Next.js 16, React 19, TailwindCSS 4, DaisyUI
- **Backend / API:** Node.js + Express + MongoDB Atlas
- **Authentication:** Firebase Authentication
- **Carousel / Animations:** Swiper.js, Framer Motion
- **UI Icons:** Lucide React, React Icons

---

## 📦 Installation

1. Clone the repository:

```bash
git clone https://github.com/saifurrahmanctg/noteverse-blog.git
cd noteverse-blog
```

---

2. Install dependencies:

```bash
npm install
```

---

3. Create a .env.local file in the root:

```bash
NEXT_PUBLIC_API_URL=https://noteverse-server.vercel.app
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_firebase_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

---

4. Start the development server:

```bash
npm run dev
```

---

## 🔧 Scripts

| Command            | Description                    |
| ------------------ | ------------------------------ |
| `bash npm run dev` | Run Next.js development server |
| `npm run build`    | Build production version       |
| `npm run start`    | Start production server        |
| `npm run lint`     | Run ESLint for code quality    |

---

## 📌 Usage

- Home Page: Displays hero section, features, and testimonials.
- Posts Page: Browse all posts.
- Post Detail: View full post content.
- Add Post: Authenticated users can add new posts.
- Profile / My Posts: Manage your posts and profile.
- Login/Register: Firebase authentication.

---
