<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1_o-Qja7Bb50ayNMKfn491w5A33vXGVQG

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Deploy to Vercel

To deploy this project to Vercel, follow these steps:

1. **Import the repository** in your Vercel Dashboard.
2. Vercel will automatically detect the **Vite** project preset. Keep the default build settings:
   - **Build Command:** `npm run build` (or `vite build`)
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
3. Under **Environment Variables**, add:
   - **Key:** `GEMINI_API_KEY`
   - **Value:** *Your Gemini API Key*
4. Click **Deploy**.

