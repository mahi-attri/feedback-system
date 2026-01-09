# AI Feedback System - Fynd Assessment

A production-ready, AI-powered feedback system with dual dashboards (User & Admin) built with Next.js, TypeScript, and Groq AI (Llama 3.3).

## 🎯 Project Overview

This project implements a two-dashboard system for collecting and managing customer feedback with AI-powered insights.

### Features

**User Dashboard:**
- Select star rating (1-5)
- Write review
- Receive instant AI-generated response
- Clear success/error states

**Admin Dashboard:**
- Live-updating feedback list
- AI-generated summaries
- Recommended actions for each review
- Analytics and filtering
- Auto-refresh every 10 seconds

## 🏗️ Architecture

```
feedback-system/
├── app/
│   ├── api/
│   │   ├── feedback/route.ts    # POST endpoint for submissions
│   │   └── admin/route.ts       # GET endpoint for admin data
│   ├── user/page.tsx            # User dashboard
│   ├── admin/page.tsx           # Admin dashboard
│   └── layout.tsx
├── lib/
│   ├── dataStore.ts             # In-memory data store + schemas
│   └── aiService.ts             # LLM integration (server-side)
└── package.json
```

### Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **LLM:** Groq AI - Llama 3.3 70B (via API)
- **Validation:** Zod schemas
- **Deployment:** Vercel-ready

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Groq API key (free tier available at https://console.groq.com/keys)

### Installation

1. **Clone the repository:**
```bash
git clone <your-repo-url>
cd feedback-system
```

2. **Install dependencies:**
```bash
npm install
# or
yarn install
```

3. **Set up environment variables:**
```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your Groq API key:
```
GROQ_API_KEY=gsk_your_actual_api_key_here
```

**Get your Groq API key:**
- Go to: https://console.groq.com/keys
- Sign up (free, no credit card required)
- Create API key
- Copy and paste into `.env.local`

4. **Run the development server:**
```bash
npm run dev
# or
yarn dev
```

5. **Open in browser:**
- Home: http://localhost:3000
- User Dashboard: http://localhost:3000/user
- Admin Dashboard: http://localhost:3000/admin

## 📦 Deployment

### Deploy to Vercel

1. **Install Vercel CLI:**
```bash
npm i -g vercel
```

2. **Deploy:**
```bash
vercel
```

3. **Add environment variables:**
```bash
vercel env add GEMINI_API_KEY
```

4. **Production deployment:**
```bash
vercel --prod
```

### Alternative: GitHub Integration

1. Push code to GitHub
2. Import repository in Vercel dashboard
3. Add `GEMINI_API_KEY` in project settings
4. Deploy

## 🔧 Technical Implementation

### JSON Schemas (Zod)

All API requests/responses use explicit JSON schemas for validation:

```typescript
// Request Schema
FeedbackSubmissionSchema = {
  rating: number (1-5),
  review: string (1-5000 chars)
}

// Response Schema
FeedbackResponseSchema = {
  success: boolean,
  message: string,
  data?: {
    id: string,
    aiResponse: string
  },
  error?: string
}
```

### Error Handling

The system gracefully handles:
- Empty reviews
- Reviews exceeding 5000 characters
- LLM API failures (with fallback responses)
- Network errors
- Invalid ratings

### Server-Side LLM Processing

All LLM calls are made server-side in `/lib/aiService.ts`:
- No client-side API keys
- Secure API route handlers
- Fallback responses if API unavailable

### Data Persistence

Uses in-memory storage (for demo purposes). In production, replace with:
- PostgreSQL
- MongoDB
- Firebase
- Supabase

Data persists during server lifetime and resets on restart.

## 📊 API Endpoints

### POST /api/feedback
Submit new feedback

**Request:**
```json
{
  "rating": 4,
  "review": "Great service!"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Feedback submitted successfully",
  "data": {
    "id": "fb_1234567890_abc123",
    "aiResponse": "Thank you for your feedback..."
  }
}
```

### GET /api/admin
Retrieve all feedback and statistics

**Response:**
```json
{
  "success": true,
  "data": {
    "feedbacks": [...],
    "stats": {
      "total": 15,
      "byRating": { "5": 8, "4": 4, "3": 2, "2": 1, "1": 0 },
      "avgRating": 4.27
    }
  }
}
```

## 🧪 Testing the System

1. **Submit feedback via User Dashboard:**
   - Navigate to `/user`
   - Select rating
   - Write review
   - Submit and verify AI response

2. **Check Admin Dashboard:**
   - Navigate to `/admin`
   - Verify feedback appears
   - Check AI summary and recommendations
   - Test filtering by rating

3. **Test error cases:**
   - Submit empty review
   - Submit very long review (>5000 chars)
   - Test network failure handling

## 🎨 Design Decisions

### Why Next.js App Router?
- Modern React features
- Built-in API routes
- Server-side rendering
- Easy Vercel deployment

### Why In-Memory Storage?
- Simple setup
- No database required for demo
- Easy to understand
- Fast performance

### Why Gemini API?
- Free tier available
- Fast inference
- Good JSON generation
- Reliable performance

### Why Zod Validation?
- Type-safe schemas
- Runtime validation
- Excellent TypeScript integration
- Clear error messages

## 🔒 Security Considerations

- API keys stored in environment variables
- All LLM calls server-side
- Input validation with Zod
- No client-side API exposure
- XSS protection via React
- CSRF protection via Next.js

## 📈 Future Improvements

- [ ] Add persistent database (PostgreSQL/MongoDB)
- [ ] Implement user authentication
- [ ] Add email notifications
- [ ] Export data to CSV/Excel
- [ ] Advanced analytics dashboard
- [ ] Sentiment analysis trends
- [ ] Multi-language support
- [ ] Rate limiting
- [ ] Caching layer

## 🐛 Known Limitations

- Data resets on server restart (in-memory storage)
- No authentication (admin dashboard is public)
- Limited to 200 reviews before performance degradation
- No pagination on admin dashboard
- Single-instance deployment (no horizontal scaling)

## 📝 License

MIT

## 👤 Author

Developed for Fynd AI Intern Assessment

---

**Note:** This is a demo/assessment project. For production use, implement:
- Real database
- Authentication
- Rate limiting
- Comprehensive error logging
- Monitoring and alerting
