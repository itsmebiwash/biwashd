# Deployment Instructions

## Prerequisites
- Node.js installed locally
- MongoDB Atlas account
- Cloudinary account
- GitHub account
- Vercel account (for Frontend)
- Render or Railway account (for Backend)

## 1. Backend Deployment (Render.com recommended)

1.  Push your code to a GitHub repository.
2.  Log in to Render and create a new **Web Service**.
3.  Connect your GitHub repository.
4.  Settings:
    -   **Root Directory**: `server`
    -   **Build Command**: `npm install`
    -   **Start Command**: `node index.js`
5.  **Environment Variables**: Add the following in the Render dashboard:
    -   `MONGODB_URI`: Your MongoDB connection string.
    -   `JWT_SECRET`: A strong secret key.
    -   `CLOUDINARY_CLOUD_NAME`: From Cloudinary dashboard.
    -   `CLOUDINARY_API_KEY`: From Cloudinary dashboard.
    -   `CLOUDINARY_API_SECRET`: From Cloudinary dashboard.
    -   `CLIENT_URL`: The URL of your frontend (e.g., `https://biwashd-portfolio.vercel.app`).
    -   `PORT`: `10000` (Render default) or generic.

## 2. Frontend Deployment (Vercel)

1.  Log in to Vercel and "Add New > Project".
2.  Import the same GitHub repository.
3.  **Framework Preset**: Vite
4.  **Root Directory**: `client` (Edit this to point to the `client` folder).
5.  **Environment Variables**:
    -   `VITE_API_URL`: The URL of your deployed backend (e.g., `https://your-backend-service.onrender.com/api`).
6.  Click **Deploy**.

## 3. Initial Setup

1.  Once deployed, navigate to your live site.
2.  Go to `/admin/login`.
3.  Since there is no user yet, you might need to register an admin manually via Postman or temporarily enable the registration route in `server/routes/authRoutes.js`.
    -   *Tip*: Use an API tool to POST to `https://your-backend.onrender.com/api/auth/register` with `{"username": "admin", "password": "yourpassword"}` using the `registerUser` controller.
    -   **After creating the admin**, disable or protect the register route!

## 4. Admin Panel Usage
1.  Log in with your new admin credentials.
2.  Go to **Settings** to configure the site title, hero text, and social links.
3.  Go to **Projects** to upload your work.
4.  Go to **Services** to add your offerings.

## Local Development
1.  **Backend**:
    ```bash
    cd server
    npm install
    npm start
    ```
2.  **Frontend**:
    ```bash
    cd client
    npm install
    npm run dev
    ```
