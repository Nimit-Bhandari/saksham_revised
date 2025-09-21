# Saksham: AI-Powered Career Navigator

> *"Connecting India's diverse talent with transformative internships"*

## 🎯 Project Overview

**Saksham** (meaning "Capable" in Hindi) is an AI-powered internship recommendation engine designed specifically for the PM Internship Scheme. Our solution addresses the critical challenge of misaligned internship applications, particularly among students from rural and underserved communities who face barriers due to limited digital literacy and awareness.

## 🚀 The Problem We Solve

- **High Volume of Misaligned Applications**: Students apply for unsuitable internships due to lack of awareness
- **Digital Literacy Barriers**: Traditional portals are not intuitive for first-generation learners
- **Lost Opportunities**: Deserving candidates miss out on relevant internships
- **Inefficient Matching**: Basic search and filter systems fail to provide personalized recommendations

## 💡 Our Solution

Saksham is a lightweight, inclusive AI-powered recommendation engine that provides 3-5 highly relevant internship suggestions through:

### 🔧 Core Features

1. **Hybrid Intelligence System**
   - Rule-based filtering for immediate results
   - Lightweight machine learning for pattern recognition
   - Natural Language Processing for nuanced matching

2. **Accessibility-First Design**
   - Mobile-first Progressive Web App (PWA)
   - Voice-enabled multilingual interface
   - Low-bandwidth optimization for rural areas
   - Icon-driven UI with minimal text

3. **Explainable AI**
   - Clear reasoning for each recommendation
   - Visual indicators showing skill matches (✅), stipend (💰), location (📍)
   - "Why this internship for you?" explanations

4. **Skill Enhancement Integration**
   - Skill-Gap Analyzer identifies missing competencies
   - Recommendations for government-backed courses (SWAYAM, NPTEL)
   - Personalized learning pathways

5. **Human-in-the-Loop Support**
   - Connection with volunteer mentors
   - Guidance on demand system
   - Trust-building through human interaction

6. **Internship Radio**
   - 30-second audio/video "Internship Trailers"
   - Local language support
   - Engaging overviews to overcome literacy barriers

## 🏗️ Technical Architecture

### Frontend
- **Technology**: React Progressive Web App (PWA)
- **Features**: Offline-first capability, voice input, multilingual support
- **Deployment**: Firebase Hosting with global CDN

### Backend
- **Framework**: Node.js with Express.js for scalable REST APIs
- **Architecture**: Lightweight, scalable microservices
- **Deployment**: Docker containers on Google Cloud Run or Heroku

### Database
- **Primary**: MongoDB (NoSQL document database)
- **Benefits**: Real-time capabilities, scalability, flexible schema design

### AI/ML Components
- **Speech Recognition**: Web Speech API with Indic language support
- **NLP**: Indic NLP libraries for multilingual text processing
- **Recommendation Engine**: Hybrid rule-based and collaborative filtering

## 🎯 MVP Features (Hackathon Ready)

Our MVP focuses on core functionality for immediate impact:

1. **User Onboarding**
   - Simple profile creation wizard
   - Voice-enabled input for education and skills
   - Gamified personality assessment

2. **Smart Matching**
   - Rule-based recommendation engine
   - Location, education, and interest-based scoring
   - Top 3-5 internship suggestions

3. **Voice Interface**
   - Hindi and English speech recognition
   - Natural language query processing
   - Hands-free navigation

4. **Explainable Results**
   - Icon-based match explanations
   - Skill gap identification
   - Course recommendations

5. **PWA Capabilities**
   - Offline browsing of cached internships
   - App-like experience on mobile devices
   - Low-bandwidth optimization

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (v5.0 or higher)
- npm or yarn package manager
- MongoDB Atlas account (for cloud deployment)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-org/saksham-ai.git
   cd saksham-ai
   ```

2. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm start
   ```

3. **Backend Setup**
   ```bash
   cd backend
   npm install
   npm run dev
   ```

4. **Database Configuration**
   - Create a MongoDB Atlas cluster or install MongoDB locally
   - Get your MongoDB connection string
   - Configure environment variables

### Environment Variables

Create `.env` files in both frontend and backend directories:

**Frontend (.env)**
```
REACT_APP_API_BASE_URL=http://localhost:5000
REACT_APP_SPEECH_API_KEY=your_speech_api_key
```

**Backend (.env)**
```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=5000
NODE_ENV=development
```

## 📱 Usage

1. **User Registration**: Complete the simple onboarding wizard
2. **Voice Input**: Use the microphone button to speak your preferences
3. **Get Recommendations**: View personalized internship matches
4. **Understand Matches**: Check explainable AI indicators
5. **Skill Analysis**: Review skill gaps and course suggestions
6. **Apply**: Direct links to internship applications

## 🌟 Unique Value Propositions

- **Hyper-Personalized**: Clear, actionable insights beyond simple listing
- **Inclusive by Design**: Voice-first, multilingual, low-bandwidth approach
- **Empowerment Focus**: Career development tool with skill building
- **Explainable AI**: Transparent reasoning for trust and understanding
- **Human Touch**: Mentor connectivity for personalized guidance

## 📊 Expected Impact

### For Students
- Equal access to opportunities regardless of background
- Informed decision-making capabilities
- Enhanced employability through skill development

### For PM Internship Scheme
- Reduced irrelevant applications
- Higher internship completion rates
- Data-driven policy insights

### National Benefits
- Bridged skill gaps between academia and industry
- More competitive workforce development
- Improved digital inclusion

## 🛣️ Roadmap

### Phase 1: MVP Launch (Current)
- Core recommendation engine
- Basic PWA with voice input
- Rule-based matching system

### Phase 2: Enhancement (Next 6 months)
- Machine learning integration
- Advanced NLP capabilities
- Expanded mentor network

### Phase 3: Scale (Year 1+)
- Integration with other government portals
- Comprehensive career guidance platform
- National deployment

## 🤝 Contributing

We welcome contributions! Please read our [Contributing Guidelines](CONTRIBUTING.md) for details on our code of conduct and development process.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- AI4Bharat for Indic NLP resources
- Government of India's PM Internship Scheme
- Open source community for various tools and libraries

## 📞 Contact

For questions, support, or collaboration:
- **Email**: team@saksham-ai.org
- **GitHub**: [Saksham-AI Repository](https://github.com/your-org/saksham-ai)

---

**Built with ❤️ for India's diverse talent ecosystem**
