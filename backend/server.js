require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5001;
console.log(`SERVER VERSION: 3.0 - PORT ${PORT}`);

// Middleware
app.use(cors({
    origin: process.env.ALLOWED_ORIGIN || '*'
}));
app.use(express.json());
// Serve uploaded files statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Data file paths
const DATA_FILE = path.join(__dirname, 'data', 'projects.json');
const TESTIMONIALS_FILE = path.join(__dirname, 'data', 'testimonials.json');

// Ensure data directory and files exist
if (!fs.existsSync(path.join(__dirname, 'data'))) {
    fs.mkdirSync(path.join(__dirname, 'data'));
}
[DATA_FILE, TESTIMONIALS_FILE].forEach(file => {
    if (!fs.existsSync(file)) {
        fs.writeFileSync(file, '[]');
    }
});

// Ensure uploads directory exists
if (!fs.existsSync(path.join(__dirname, 'uploads'))) {
    fs.mkdirSync(path.join(__dirname, 'uploads'));
}

// Multer Setup for File Uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        // Create unique filename: timestamp + original extension
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage }).fields([
    { name: 'image', maxCount: 1 },
    { name: 'video', maxCount: 1 },
    { name: 'avatar', maxCount: 1 }
]);

// Routes

// Login Endpoint (Simple Hardcoded)
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@unify.com';
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        res.json({ success: true, user: { email, role: 'admin' } });
    } else {
        res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
});

// --- Projects API ---

// Get All Projects
app.get('/api/projects', (req, res) => {
    fs.readFile(DATA_FILE, 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Failed to read data' });
        }
        res.json(JSON.parse(data || '[]'));
    });
});

// Add New Project (with Image and optional Video)
app.post('/api/projects', (req, res) => {
    upload(req, res, (err) => {
        if (err) {
            return res.status(400).json({ error: err.message });
        }

        const { title, category, projectUrl } = req.body;
        const files = req.files || {};

        if (!files.image || !files.image[0]) {
            return res.status(400).json({ error: 'Image is required' });
        }

        const newProject = {
            id: Date.now().toString(),
            title,
            category,
            projectUrl: projectUrl || '',
            image: `http://localhost:${PORT}/uploads/${files.image[0].filename}`,
            video: files.video ? `http://localhost:${PORT}/uploads/${files.video[0].filename}` : null,
            createdAt: new Date().toISOString()
        };

        fs.readFile(DATA_FILE, 'utf8', (err, data) => {
            if (err) {
                return res.status(500).json({ error: 'Failed to read data' });
            }

            const projects = JSON.parse(data || '[]');
            projects.unshift(newProject);

            fs.writeFile(DATA_FILE, JSON.stringify(projects, null, 2), (err) => {
                if (err) {
                    return res.status(500).json({ error: 'Failed to save data' });
                }
                res.status(201).json(newProject);
            });
        });
    });
});

// Delete Project
app.delete('/api/projects/:id', (req, res) => {
    const { id } = req.params;

    fs.readFile(DATA_FILE, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ error: 'Failed to read data' });
        }

        let projects = JSON.parse(data || '[]');
        const projectToDelete = projects.find(p => p.id === id);

        if (!projectToDelete) {
            return res.status(404).json({ error: 'Project not found' });
        }

        projects = projects.filter(p => p.id !== id);

        // Delete the files associated with the project
        if (projectToDelete.image && projectToDelete.image.includes('/uploads/')) {
            const filename = projectToDelete.image.split('/uploads/')[1];
            const filePath = path.join(__dirname, 'uploads', filename);
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        }
        if (projectToDelete.video && projectToDelete.video.includes('/uploads/')) {
            const filename = projectToDelete.video.split('/uploads/')[1];
            const filePath = path.join(__dirname, 'uploads', filename);
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        }

        fs.writeFile(DATA_FILE, JSON.stringify(projects, null, 2), (err) => {
            if (err) {
                return res.status(500).json({ error: 'Failed to save data' });
            }
            res.json({ success: true, id });
        });
    });
});

// --- Testimonials API ---

// Get All Testimonials
app.get('/api/testimonials', (req, res) => {
    fs.readFile(TESTIMONIALS_FILE, 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Failed to read data' });
        }
        res.json(JSON.parse(data || '[]'));
    });
});

// Add New Testimonial
app.post('/api/testimonials', (req, res) => {
    upload(req, res, (err) => {
        if (err) return res.status(400).json({ error: err.message });

        const { name, role, quote, metric, metricGoal, type, dark } = req.body;
        const files = req.files || {};

        const newTestimonial = {
            id: Date.now().toString(),
            type: type || 'small',
            metric: metric || '',
            metricGoal: metricGoal || '',
            quote,
            author: {
                name,
                role,
                avatar: (files.avatar && files.avatar[0]) ? `http://localhost:${PORT}/uploads/${files.avatar[0].filename}` : `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
            },
            dark: dark === 'true',
            createdAt: new Date().toISOString()
        };

        fs.readFile(TESTIMONIALS_FILE, 'utf8', (err, data) => {
            if (err) {
                return res.status(500).json({ error: 'Failed to read data' });
            }

            const testimonials = JSON.parse(data || '[]');
            testimonials.unshift(newTestimonial);

            fs.writeFile(TESTIMONIALS_FILE, JSON.stringify(testimonials, null, 2), (err) => {
                if (err) {
                    return res.status(500).json({ error: 'Failed to save data' });
                }
                res.status(201).json(newTestimonial);
            });
        });
    });
});

// Delete Testimonial
app.delete('/api/testimonials/:id', (req, res) => {
    const { id } = req.params;

    fs.readFile(TESTIMONIALS_FILE, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ error: 'Failed to read data' });
        }

        let testimonials = JSON.parse(data || '[]');
        const toDelete = testimonials.find(t => t.id === id);

        if (!toDelete) {
            return res.status(404).json({ error: 'Testimonial not found' });
        }

        testimonials = testimonials.filter(t => t.id !== id);

        // Delete avatar if local
        if (toDelete.author.avatar && toDelete.author.avatar.includes('/uploads/')) {
            const filename = toDelete.author.avatar.split('/uploads/')[1];
            const filePath = path.join(__dirname, 'uploads', filename);
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        }

        fs.writeFile(TESTIMONIALS_FILE, JSON.stringify(testimonials, null, 2), (err) => {
            if (err) {
                return res.status(500).json({ error: 'Failed to save data' });
            }
            res.json({ success: true, id });
        });
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
