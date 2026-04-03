
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Simple test route
app.get('/', (req, res) => {
    res.json({ message: 'WASSCE AI Matcher API is running!' });
});

app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.post('/api/match', (req, res) => {
    console.log('Match endpoint called');
    res.json({
        success: true,
        matches: [
            {
                university: "University of Ghana (UG)",
                program: "BSc Computer Science",
                description: "Programming, AI, and software engineering",
                career: "Software Developer, IT Consultant",
                advice: "Your math grade looks strong!",
                requirements: "Credit in Mathematics and English (C6 or better)"
            },
            {
                university: "KNUST",
                program: "BSc Civil Engineering",
                description: "Infrastructure and construction",
                career: "Civil Engineer, Project Manager",
                advice: "Physics is important for this program",
                requirements: "Credit in Mathematics, Physics, and English"
            }
        ]
    });
});

app.post('/api/ask', (req, res) => {
    console.log('Ask endpoint called');
    res.json({
        success: true,
        answer: "Thank you for your question! For specific admission requirements, please visit the university's official website or contact their admissions office."
    });
});

app.get('/api/universities', (req, res) => {
    res.json({
        success: true,
        universities: [
            { name: "University of Ghana (UG)", website: "https://www.ug.edu.gh", type: "Public" },
            { name: "KNUST", website: "https://www.knust.edu.gh", type: "Public" },
            { name: "University of Cape Coast (UCC)", website: "https://www.ucc.edu.gh", type: "Public" }
        ]
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`✅ Server is running!`);
    console.log(`📍 http://localhost:${PORT}`);
    console.log(`📡 API endpoints ready`);
    console.log(`   - GET  /health`);
    console.log(`   - POST /api/match`);
    console.log(`   - POST /api/ask`);
    console.log(`   - GET  /api/universities`);
});
