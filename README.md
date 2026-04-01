<<<<<<< HEAD
# ai-prototypes
AI-powered interactive prototypes for NexEra's AI Engineering Challenge
=======
# AI Prototypes

This project implements two interactive prototypes for the NexEra AI Engineering Challenge:

## Prototypes

### 1. AI-Generated 3D Asset Pipeline
**Goal:** Turn text or images into usable 3D learning content.

**Features:**
- Text input for descriptions (e.g., "yellow hard hat")
- Image upload (placeholder, not processed)
- Procedural 3D model generation based on keywords
- 3D viewer with OrbitControls (rotate, zoom, pan)
- AI-generated educational summary

**Mock AI Logic:**
- Recognizes keywords like "hat", "hammer", "tool"
- Generates corresponding 3D shapes (cylinder, box, sphere)
- Provides context-specific summaries

### 2. Natural Language → Avatar Animation
**Goal:** Control a 3D avatar with human text commands.

**Features:**
- Text input for commands (e.g., "walk to the table")
- Simple avatar (rectangular prism)
- Animation based on command parsing
- AI explanation of the action
- 3D viewer with OrbitControls

## Setup & Development

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

## Deployment

This project is configured for deployment on **GitHub Pages**.

### GitHub Pages Setup
1. Go to your repository: https://github.com/Phumzile123/ai-prototypes
2. Click **Settings** tab
3. Scroll down to **Pages** section
4. Under **Source**, select **GitHub Actions**
5. The site will be available at: https://phumzile123.github.io/ai-prototypes/

### Manual Deployment (Alternative)
If you prefer manual deployment:
1. Run `npm run build`
2. Commit and push the `dist/` folder
3. In repository Settings → Pages, select **Deploy from a branch**
4. Choose `main` branch and `/dist` folder

## Architecture

- **Framework:** Vite + Vanilla JavaScript
- **3D Engine:** Three.js
- **Styling:** CSS
- **Build Tool:** Vite

## AI Integration (Future)

The prototypes currently use mock AI logic. For production:

### Prototype 1 (3D Asset Pipeline)
- **Text-to-3D:** OpenAI GPT-4 + Stable Diffusion
- **Image-to-3D:** CLIP + Neural Radiance Fields
- **3D Processing:** Blender Python API or Three.js modifiers

### Prototype 2 (Avatar Animation)
- **NLP Processing:** OpenAI GPT-4 or Hugging Face transformers
- **Animation Mapping:** Mixamo API or custom animation system
- **Avatar System:** Ready Player Me or custom 3D models

## Project Structure
```
ai-3d-demo/
├── index.html          # Main HTML file
├── package.json        # Dependencies and scripts
├── src/
│   ├── main.js         # Main application logic
│   └── style.css       # Styles
├── dist/               # Build output (generated)
└── README.md           # This file
```

## Assessment Requirements Met

✅ **User Interaction** - Text inputs and 3D viewers  
✅ **AI Processing** - Mock AI logic with keyword recognition  
✅ **Visible Outcomes** - 3D models and animations  
✅ **Hosted Demo** - GitHub Pages deployment  
✅ **Documentation** - This README and inline comments  
✅ **GitHub Repository** - https://github.com/Phumzile123/ai-prototypes  

## Next Steps

1. **Install Node.js** if not already installed
2. **Set up GitHub Pages** for hosting
3. **Implement real AI APIs** (OpenAI, etc.)
4. **Add proper 3D model loading** (GLTF/GLB)
5. **Enhance avatar animations** with Mixamo
6. **Add image upload processing**
7. **Implement proper error handling**
8. **Add loading states and UI improvements**

**Mock AI Logic:**
- Parses commands for keywords ("walk", "wave", "point")
- Animates avatar position/rotation accordingly
- Provides training-relevant explanations

## Technology Stack
- **Framework:** Vite (vanilla JavaScript)
- **3D Engine:** Three.js
- **Controls:** OrbitControls for camera interaction
- **Styling:** Basic CSS

## Setup Instructions
1. Ensure Node.js is installed
2. Clone/download the project
3. Run `npm install` to install dependencies (Vite, Three.js)
4. Run `npm run dev` to start the development server
5. Open the provided URL in a browser

## Build and Deployment
- `npm run build` to create production build
- Deploy `dist/` folder to hosting platforms like:
  - Netlify
  - Vercel
  - GitHub Pages

## Limitations and Next Steps
- **AI Integration:** Currently uses mock logic. Integrate with real AI APIs (e.g., OpenAI for text generation, Hugging Face for image-to-3D, Mixamo for animations).
- **3D Models:** Procedural shapes only. Add GLTF/GLB loading for real models.
- **Image Processing:** Placeholder. Add computer vision for image analysis.
- **Avatar:** Basic shape. Use rigged models with proper animations.
- **Scalability:** Add backend for processing, database for models.

## Architecture
- **Frontend:** Single-page app with two sections
- **3D Rendering:** Separate scenes for each prototype
- **Event Handling:** Button clicks trigger mock AI processing
- **Modular:** Easy to extend with real AI services

## Why This Approach
- **Simplicity:** Focused on core functionality without complex graphics
- **Interactivity:** Full user interaction and meaningful outcomes
- **Scalability:** Structure allows easy integration of real AI pipelines
- **Education Focus:** Summaries and explanations tailored for training scenarios

This prototype demonstrates the potential for AI-driven 3D learning tools and interactive avatars in human training modules.
>>>>>>> 9b63e8f (Initial commit: AI prototypes scaffolding with Vite and Three.js)
