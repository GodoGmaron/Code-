import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Construct __dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 3001;
const DATA_FILE = path.join(__dirname, 'data', 'projects.json');

app.use(cors());
app.use(express.json());

// Ensure data directory and file exist
if (!fs.existsSync(path.dirname(DATA_FILE))) {
    fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
}
if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, '[]');
}

// Helpers
const readData = () => {
    try {
        const data = fs.readFileSync(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        console.error('Error reading data:', err);
        return [];
    }
};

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
app.get('/projects', (req, res) => {
    const projects = readData();
    res.json(projects);
});

app.post('/projects', (req, res) => {
    const newProject = req.body;
    const projects = readData();

    if (newProject.id) {
        // Update
        const index = projects.findIndex(p => p.id === newProject.id);
        if (index !== -1) {
            projects[index] = { ...projects[index], ...newProject, updatedAt: new Date().toISOString() };
        } else {
            projects.push({ ...newProject, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
        }
    } else {
        // Create
        const project = {
            id: Date.now().toString(),
            ...newProject,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        projects.push(project);
    }

    writeData(projects);
    res.json({ success: true });
});

app.delete('/projects/:id', (req, res) => {
    const { id } = req.params;
    let projects = readData();
    projects = projects.filter(p => p.id !== id);
    writeData(projects);
    res.json({ success: true });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
