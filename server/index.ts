import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Types
interface Medication {
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
}

interface Prescription {
    id: string;
    patientName: string;
    date: string;
    medications: Medication[];
    createdAt: string;
}

// In-memory database
let prescriptions: Prescription[] = [];

// Routes
app.get('/api/prescriptions', (req: Request, res: Response) => {
    res.json(prescriptions);
});

app.post('/api/prescriptions', (req: Request, res: Response) => {
    const prescription = req.body;
    // Basic validation
    if (!prescription.patientName || !prescription.medications || !Array.isArray(prescription.medications)) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    const newRecord: Prescription = {
        id: Date.now().toString(),
        ...prescription,
        createdAt: new Date().toISOString()
    };

    prescriptions.push(newRecord);
    res.status(201).json(newRecord);
});

// TODO: Something seems missing here... 
// The frontend is currently calling OpenAI directly. 
// Should we have a route to handle that securely?

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
