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
