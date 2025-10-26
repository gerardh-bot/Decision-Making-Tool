# Decision Making Assessment Tool

A comprehensive personality assessment tool that evaluates decision-making styles based on the Rowe-Boulgarides model, featuring four distinct styles: Analytical, Conceptual, Directive, and Behavioral.

## Features

- 20-question interactive assessment
- Beautiful visual results with score comparison to population means
- Detailed style breakdowns and personalized insights
- Responsive design with Tailwind CSS
- Modern React with Vite for fast performance

## Deployment to Netlify

### Method 1: Deploy via Git (Recommended)

1. **Initialize Git Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **Push to GitHub** (or GitLab/Bitbucket)
   - Create a new repository on GitHub
   - Push your code:
   ```bash
   git remote add origin YOUR_GITHUB_REPO_URL
   git branch -M main
   git push -u origin main
   ```

3. **Deploy on Netlify**
   - Go to [Netlify](https://www.netlify.com/)
   - Click "Add new site" → "Import an existing project"
   - Choose your Git provider and select your repository
   - Netlify will auto-detect the settings (already configured in `netlify.toml`)
   - Click "Deploy site"

### Method 2: Deploy via Netlify CLI

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Build the Project**
   ```bash
   npm install
   npm run build
   ```

3. **Deploy**
   ```bash
   netlify deploy --prod
   ```
   - Follow the prompts to create/link to a site
   - Choose `dist` as your deploy folder

### Method 3: Drag and Drop

1. **Build the Project**
   ```bash
   npm install
   npm run build
   ```

2. **Manual Deploy**
   - Go to [Netlify Drop](https://app.netlify.com/drop)
   - Drag and drop the `dist` folder
   - Your site will be live instantly!

## Local Development

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   - Navigate to `http://localhost:5173`

## Build Configuration

The project is configured with:
- **Build Command**: `npm run build`
- **Publish Directory**: `dist`
- **Framework**: Vite + React
- **Styling**: Tailwind CSS

All configuration is handled in `netlify.toml`, so Netlify will automatically use the correct settings.

## Project Structure

```
decision-assessment/
├── src/
│   ├── DecisionMakingAssessment.jsx  # Main component
│   ├── main.jsx                       # React entry point
│   └── index.css                      # Tailwind imports
├── index.html                         # HTML template
├── package.json                       # Dependencies
├── vite.config.js                     # Vite configuration
├── tailwind.config.js                 # Tailwind configuration
├── postcss.config.js                  # PostCSS configuration
└── netlify.toml                       # Netlify configuration
```

## Technologies Used

- React 18
- Vite
- Tailwind CSS
- Lucide React (for icons)

## License

This project is open source and available for personal and commercial use.
