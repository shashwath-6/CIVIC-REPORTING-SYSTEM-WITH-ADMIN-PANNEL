import express from 'express';
import path from 'path';
import {fileURLToPath} from 'url';

const app = express();
const PORT = 3500;

// Fix __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Routes for pages
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));
app.get('/stats', (req, res) => res.sendFile(path.join(__dirname, 'stats.html')));
app.get('/chat_bot', (req, res) => res.sendFile(path.join(__dirname, 'chat_bot.html')));

// API endpoint for random issue
app.get('/api/issue', (req, res) => {
    const randomPriorities = [1, 2, 3, 4, 5];
    const randomEmail = ["alice.smith@example.com","brian.jones@testmail.com","charlie.williams@demo.org","diana.martin@mailinator.com","ethan.brown@sample.net"]
    const randomName = [
        "Alice Smith",
        "Brian Jones",
        "Charlie Williams",
        "Diana Martin",
        "Ethan Brown"
    ];
    const phoneNumbers = [
        "+91 9876543210",
        "+91 9123456789",
        "+91 9988776655",
        "+91 9001122334",
        "+91 9112233445"
    ];
    const descriptions = [
        "There is a large pothole causing traffic delays on the main road.",
        "Street lights are not working in the residential area.",
        "Overflowing garbage bins creating unhygienic conditions.",
        "Water leakage from a broken pipe flooding the street.",
        "Damaged footpath making it difficult for pedestrians to walk safely."
    ];
    const locations = [
        "MG Road, Bangalore",
        "Connaught Place, Delhi",
        "Marine Drive, Mumbai",
        "Park Street, Kolkata",
        "Brigade Road, Bangalore"
    ];

    const randomStatus = ['Pending', 'In Progress', 'Resolved'];

    const issue = {
        name: randomName[Math.floor(Math.random() * randomPriorities.length)],
        email: randomEmail[Math.floor(Math.random() * randomPriorities.length)],
        phone: phoneNumbers[Math.floor(Math.random() * phoneNumbers.length)],
        description: descriptions[Math.floor(Math.random() * descriptions.length)],
        priority: randomPriorities[Math.floor(Math.random() * randomPriorities.length)],
        location: locations[Math.floor(Math.random() * locations.length)],  // <-- COMMA HERE
        photos: [
            "https://tse2.mm.bing.net/th/id/OIP.Kc5h3LgNXOfn-3oF65RdOAHaFj?rs=1&pid=ImgDetMain&o=7&rm=3"
        ],
        status: randomStatus[Math.floor(Math.random() * randomStatus.length)]
    };


    res.json(issue);
});

// Start server
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
