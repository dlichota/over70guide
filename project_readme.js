# Vitality 70+ Deployment Guide

To deploy this project to Netlify:

1. **Create a Folder:** Create a new folder on your computer named `vitality-70-plus`.
2. **Move Files:** 
   - Move `index.html` into the root of this folder.
   - Create a subfolder named `netlify`, and inside that, a folder named `functions`.
   - Move `gemini-proxy.js` into `vitality-70-plus/netlify/functions/`.
3. **Configure API Key:**
   - Go to your Netlify Dashboard.
   - Navigate to **Site Settings > Environment Variables**.
   - Add a new variable: `GEMINI_API_KEY` and paste your Google AI Studio API key.
4. **Deploy:**
   - Drag and drop your `vitality-70-plus` folder into the Netlify "Drag and drop your site" upload area.