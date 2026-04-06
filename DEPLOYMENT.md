# Premium Resume Builder - Setup & Deployment Guide

## 🚀 Overview

A premium, offline-first resume builder featuring:
- **Canva-style Drag & Drop Editor**: Complete design freedom
- **AI-Powered Features**: Content generation, enhancement, ATS scoring
- **Offline-First Architecture**: Full functionality without internet
- **Premium UI**: Dark theme with 3D WebGL animations
- **Local Storage**: IndexedDB for privacy-focused data management
- **Version Control**: Built-in resume versioning

## 📋 Prerequisites

- Node.js 18+ and npm/yarn
- Python 3.11+
- Modern web browser (Chrome, Firefox, Safari, Edge)

## 🛠️ Installation

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env.local

# Edit .env.local with your configuration
# For offline-only use, you can skip API keys

npm run dev
```

The frontend will be available at `http://localhost:3000`

### Backend Setup

```bash
cd backend
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

pip install -r requirements.txt
cp .env.example .env

# Edit .env with your configuration

# Run the server
uvicorn main:app --reload
```

The backend API will be available at `http://localhost:8000`

## 🎨 Features

### 1. Drag & Drop Editor
- Move, resize, and rearrange sections freely
- Real-time preview on A4/Letter paper format
- Grid alignment for precision
- Duplicate and delete sections easily

### 2. AI Assistant (Online Feature)
- **Content Generation**: Generate professional bullet points
- **Content Enhancement**: Improve existing descriptions
- **ATS Scoring**: Get compatibility scores and suggestions
- **Smart Summarization**: Create compelling summaries

### 3. Templates
- Minimal Student (No experience)
- Internship Pro (With internships)
- Fresher Elite (Professional)
- Technical Focus (Tech/Engineering)
- Creative Edge (Design/Creative)
- Business Classic (Business/Management)

### 4. Offline Functionality
- Create and edit resumes without internet
- Auto-save to local IndexedDB
- Version history with restore capability
- Export to PDF locally

### 5. Premium UI
- Dark, sleek aesthetic
- 3D WebGL hero animation
- Smooth Framer Motion animations
- Glass morphism effects
- Micro-interactions throughout

## 📦 Project Structure

```
premium-resume-builder/
├── frontend/
│   ├── app/
│   │   ├── page.tsx              # Landing page
│   │   ├── editor/
│   │   │   └── page.tsx          # Main editor
│   │   ├── globals.css           # Global styles
│   │   └── layout.tsx            # Root layout
│   ├── components/
│   │   ├── ui/                   # shadcn/ui components
│   │   ├── editor/
│   │   │   ├── ResumeCanvas.tsx  # Drag & drop canvas
│   │   │   ├── SectionToolbar.tsx # Section controls
│   │   │   ├── AIAssistant.tsx   # AI modal
│   │   │   └── TemplateSelector.tsx
│   │   └── WebGLHero.tsx         # 3D hero animation
│   ├── lib/
│   │   ├── database.ts           # IndexedDB wrapper
│   │   └── utils.ts              # Utilities
│   └── package.json
├── backend/
│   ├── main.py                   # FastAPI application
│   ├── requirements.txt          # Python dependencies
│   └── .env.example
└── README.md
```

## 🔧 Configuration

### Frontend Configuration (.env.local)

```env
# Required
NEXT_PUBLIC_API_URL=http://localhost:8000

# Optional - Only needed for AI features
NEXT_PUBLIC_OPENAI_API_KEY=sk-...
NEXT_PUBLIC_ANTHROPIC_API_KEY=sk-ant-...

# Feature Flags
NEXT_PUBLIC_ENABLE_AI_FEATURES=true
NEXT_PUBLIC_ENABLE_CLOUD_SYNC=false
```

### Backend Configuration (.env)

```env
# Database
DATABASE_URL=sqlite:///./resumes.db

# Security
SECRET_KEY=your-secret-key-change-in-production

# AI APIs (Optional)
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...

# CORS
ALLOWED_ORIGINS=http://localhost:3000
```

## 🚀 Deployment

### Frontend (Vercel/Netlify)

```bash
cd frontend
npm run build

# The build output will be in .next/
# Deploy using your preferred platform
```

### Backend (Any Python hosting)

```bash
cd backend

# Install production dependencies
pip install -r requirements.txt

# Run with production server
gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker
```

### Docker Deployment

```dockerfile
# Frontend Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

```dockerfile
# Backend Dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0"]
```

## 💾 Data Storage

### Local Storage (IndexedDB)
- **Resumes**: All resume data
- **Versions**: Complete version history
- **Templates**: Available templates
- **Settings**: User preferences

### Backup & Restore
```typescript
// Export resume
const json = await exportResume(resumeId)
// Save to file or cloud

// Import resume
const newId = await importResume(jsonData)
```

## 🎯 AI Integration

The app supports multiple AI providers:

### OpenAI Integration
```typescript
// In production, configure API endpoint
const response = await fetch('/api/ai/generate', {
  method: 'POST',
  body: JSON.stringify({
    prompt: userInput,
    type: 'write'
  })
})
```

### Anthropic Claude Integration
```python
# Backend implementation
from anthropic import Anthropic

client = Anthropic(api_key=os.getenv("ANTHROPIC_API_KEY"))
response = client.messages.create(
    model="claude-3-sonnet-20240229",
    messages=[{"role": "user", "content": prompt}]
)
```

## 🔐 Security Considerations

1. **API Keys**: Never commit API keys to version control
2. **CORS**: Configure allowed origins in production
3. **Rate Limiting**: Implement rate limiting for AI endpoints
4. **Data Privacy**: All data stored locally by default
5. **HTTPS**: Use HTTPS in production for API calls

## 🧪 Testing

```bash
# Frontend tests
cd frontend
npm test

# Backend tests
cd backend
pytest
```

## 📱 Progressive Web App (PWA)

The app includes PWA support for:
- Offline functionality
- Install on mobile/desktop
- App-like experience
- Push notifications (optional)

## 🎨 Customization

### Branding
Edit colors in `tailwind.config.js`:
```javascript
colors: {
  primary: '#8B5CF6',  // Violet
  secondary: '#6D28D9', // Purple
}
```

### Templates
Add new templates in `lib/database.ts`:
```typescript
{
  id: 'custom-template',
  name: 'Custom Template',
  category: 'Your Category',
  structure: { /* layout */ }
}
```

## 🐛 Troubleshooting

### Frontend Issues
- **Build errors**: Clear `.next` folder and rebuild
- **Database errors**: Clear IndexedDB in browser dev tools
- **Slow animations**: Reduce particle count in WebGLHero

### Backend Issues
- **Import errors**: Verify Python version (3.11+)
- **Database errors**: Check SQLite file permissions
- **CORS errors**: Verify ALLOWED_ORIGINS in .env

## 📊 Performance Optimization

1. **Code Splitting**: Next.js handles automatically
2. **Image Optimization**: Use Next.js Image component
3. **Bundle Size**: Monitor with `npm run analyze`
4. **Database**: Index frequently queried fields
5. **Caching**: Implement service worker caching

## 🔄 Updates & Maintenance

```bash
# Update dependencies
cd frontend && npm update
cd backend && pip install -U -r requirements.txt

# Check for security vulnerabilities
npm audit
pip check
```

## 📞 Support

For issues or questions:
1. Check existing GitHub issues
2. Review documentation
3. Open new issue with details

## 📝 License

Premium Resume Builder - Production Ready
© 2026 - All Rights Reserved

## 🎉 Credits

Built with:
- Next.js 14
- React 18
- FastAPI
- shadcn/ui
- Tailwind CSS
- Framer Motion
- Three.js
- Dexie.js

---

**Happy Resume Building! 🚀**
