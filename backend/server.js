const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'data', 'projects.json');
const USERS_FILE = path.join(__dirname, 'data', 'users.json');

app.use(cors());
app.use(bodyParser.json());

// Ensure data directory exists
if (!fs.existsSync(path.join(__dirname, 'data'))) {
    fs.mkdirSync(path.join(__dirname, 'data'));
}

// Initialize projects file if not exists
if (!fs.existsSync(DATA_FILE)) {
    // Seed with some dummy data if needed, or empty array
    // I'll add one sample project to verify it works
    const initialProjects = [
        {
            "id": 1,
            "code": "PRJ-2024-001",
            "name": "Burj Khalifa Cleaning",
            "client": "Emaar",
            "industry": "Real Estate",
            "value": 5000000,
            "score": 85.5,
            "decision": "Bid",
            "salesRep": "Amine Boukhris",
            "submittedDate": "2024-01-15",
            "scope": {
                "cleaning": 100,
                "maintenance": 0,
                "security": 0,
                "landscaping": 0,
                "laundry": 0,
                "supportServices": 0,
                "others": 0
            },
            "details": {
                "salesRep": "Amine Boukhris",
                "emirate": "Dubai",
                "contractDuration": "12 Months",
                "deadlineDate": "2024-02-01"
            },
            "status": "Approved",
            "reviewDecision": "Approved",
            "changeRequests": [],
            "addedToTVDashboard": true
        }
    ];
    fs.writeFileSync(DATA_FILE, JSON.stringify(initialProjects, null, 2));
}

// Helper to read data
const readData = () => {
    try {
        const data = fs.readFileSync(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        console.error('Error reading data:', err);
        return [];
    }
};

// Helper to write data
const writeData = (data) => {
    try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
        return true;
    } catch (err) {
        console.error('Error writing data:', err);
        return false;
    }
};

// Routes

// Get all projects
app.get('/api/projects', (req, res) => {
    const projects = readData();
    res.json(projects);
});

// Create new project
app.post('/api/projects', (req, res) => {
    const projects = readData();
    const newProject = req.body;
    
    // Ensure unique ID
    const maxId = projects.reduce((max, p) => p.id > max ? p.id : max, 0);
    newProject.id = maxId + 1;
    
    projects.push(newProject);
    writeData(projects);
    
    res.status(201).json(newProject);
});

// Update project
app.put('/api/projects/:id', (req, res) => {
    const projects = readData();
    const id = parseInt(req.params.id);
    const updatedProject = req.body;
    
    const index = projects.findIndex(p => p.id === id);
    if (index !== -1) {
        // Merge existing data with updates to ensure no data loss if partial update
        projects[index] = { ...projects[index], ...updatedProject };
        writeData(projects);
        res.json(projects[index]);
    } else {
        res.status(404).json({ message: 'Project not found' });
    }
});

// Delete project
app.delete('/api/projects/:id', (req, res) => {
    let projects = readData();
    const id = parseInt(req.params.id);
    
    const initialLength = projects.length;
    projects = projects.filter(p => p.id !== id);
    
    if (projects.length < initialLength) {
        writeData(projects);
        res.json({ message: 'Project deleted' });
    } else {
        res.status(404).json({ message: 'Project not found' });
    }
});

// Login endpoint (Mock)
app.post('/api/auth/login', (req, res) => {
    const { username, password } = req.body;
    // Simple hardcoded check as per rudimentary requirements
    if (username === 'admin' && password === 'admin') {
        res.json({ success: true, user: { name: 'Administrator', role: 'admin' }, token: 'mock-token-admin' });
    } else if (username === 'reviewer' && password === 'reviewer') {
        res.json({ success: true, user: { name: 'Reviewer', role: 'reviewer' }, token: 'mock-token-reviewer' });
    } else {
        res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
