# UNIFY Agency Website

A premium, dynamic website for UNIFY Agency featuring a custom Node.js backend, admin dashboard, and Web3Forms integration.

## 🚀 Quick Start

### 1. Prerequisite
- [Node.js](https://nodejs.org/) (v16 or higher)
- npm (installed with Node.js)

### 2. Backend Setup
The backend handles project uploads, testimonials, and admin authentication.

```bash
cd backend
npm install
```

**Configure Backend `.env`**:
Create a `.env` file in the `backend` folder:
```text
PORT=5001
ALLOWED_ORIGIN=http://localhost:5173
ADMIN_EMAIL=admin@unify.com
ADMIN_PASSWORD=admin123
```

**Run Backend**:
```bash
npm start
# or for development (auto-restart)
npm run dev
```

### 3. Frontend Setup
The frontend is built with React + Vite + GSAP.

```bash
# Return to the root folder
npm install
```

**Configure Frontend `.env`**:
Create a `.env` file in the project root:
```text
VITE_API_URL=http://localhost:5001
VITE_WEB3FORMS_KEY=your_web3forms_access_key
```

**Run Frontend**:
```bash
npm run dev
```

---

## 🛠 Features & Management

### Admin Dashboard
- **URL**: `/admin/login`
- **Functionality**: Upload projects, manage testimonials, and gallery items.
- **Storage**: Project images are stored locally in `backend/uploads`.

### Email Notifications
We use **Web3Forms** for zero-config email delivery. 
To set up:
1. Get a key from [web3forms.com](https://web3forms.com/).
2. Add it to the root `.env` as `VITE_WEB3FORMS_KEY`.

---

## 🌐 Hosting (Crucial)

> [!CAUTION]
> **Must use a VPS**: Since this project uses local file storage (`backend/uploads`) for projects and thumbnails, you **cannot** host the backend on serverless platforms like Vercel or Netlify (they delete local files periodically).
>
> **Recommended**: DigitalOcean, AWS EC2, or Linode.

### Deployment Steps:
1. Clone the repository to your VPS.
2. Follow the setup steps above.
3. Update `ALLOWED_ORIGIN` in the backend `.env` to your production URL.
4. Run `npm run build` in the root folder to generate the `dist` folder.
5. Serve the `dist` folder using Nginx/Apache and keep the backend running with `PM2`.

---

## 📂 Project Structure
- `/src`: React frontend components and pages.
- `/backend`: Node.js/Express server.
- `/backend/data`: JSON "databases" for projects and testimonials.
- `/backend/uploads`: Local storage for uploaded media.

---

## 🤝 Collaboration
When cloning this repo, ensure you:
1. Run `npm install` in **both** root and `backend` folders.
2. Create both `.env` files (they are ignored by Git for security).
