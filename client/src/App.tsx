import React, { useState, useEffect } from 'react';
// ⚠️ SECURITY WARNING: Why is this imported here?
import OpenAI from 'openai';

interface Medication {
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
}

interface Prescription {
    id?: string;
    patientName: string;
    date: string;
    medications: Medication[];
    createdAt?: string;
}

function App() {
    const [notes, setNotes] = useState<string>('');
    const [parsedResult, setParsedResult] = useState<Prescription | null>(null);
    const [history, setHistory] = useState<Prescription[]>([]);
    const [loading, setLoading] = useState<boolean>(false);

    // Fetch history on load
    useEffect(() => {
        fetch('http://localhost:3001/api/prescriptions')
            .then(res => res.json())
            .then(data => setHistory(data))
            .catch(err => console.error("Failed to fetch history:", err));
    }, []);

    const handleParse = async () => {
        setLoading(true);
        try {
            // 🚩 FIXME: This is insecure! The API Key is exposed to the browser.
            // The candidate should move this logic to the backend.
            const openai = new OpenAI({
                apiKey: "sk-placeholder-key-do-not-commit",
                dangerouslyAllowBrowser: true // This flag is a hint that something is wrong
            });

            const completion = await openai.chat.completions.create({
                messages: [
                    { role: "system", content: "You are a helpful assistant that extracts prescription details." },
                    { role: "user", content: notes }
                ],
                model: "gpt-3.5-turbo",
                // TODO: Use Structured Outputs (Zod) for better reliability
            });

            const content = completion.choices[0].message.content;
            // This is brittle. We should use structured outputs.
            console.log("Raw AI Response:", content);

            // Mocking a result for now since we don't have a real key
            setParsedResult({
                patientName: "John Doe",
                date: "2025-10-01",
                medications: [
                    {
                        name: "Amoxicillin",
                        dosage: "500mg",
                        frequency: "3x daily",
                        duration: "7 days"
                    }
                ]
            });

        } catch (error) {
            console.error("Error parsing notes:", error);
            alert("Failed to parse notes. Check console.");
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        if (!parsedResult) return;

        try {
            const res = await fetch('http://localhost:3001/api/prescriptions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(parsedResult)
            });
            const saved = await res.json();
            setHistory(prev => [...prev, saved]);
            setParsedResult(null);
            setNotes('');
        } catch (err) {
            console.error("Failed to save:", err);
        }
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto' }}>
            <h1>💊 Prescription Parser</h1>

            <div style={{ marginBottom: '20px' }}>
                <h3>1. Doctor's Notes</h3>
                <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Rx: Amoxicillin 500mg tid for 7 days..."
                    style={{ width: '100%', height: '100px', padding: '10px' }}
                />
                <br />
                <button onClick={handleParse} disabled={loading} style={{ marginTop: '10px', padding: '10px 20px' }}>
                    {loading ? "Parsing..." : "✨ Magic Parse"}
                </button>
            </div>

            {parsedResult && (
                <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', marginBottom: '20px', backgroundColor: '#f9f9f9' }}>
                    <h3>2. Review & Save</h3>
                    <label>
                        <strong>Patient:</strong>
                        <input
                            value={parsedResult.patientName}
                            onChange={e => setParsedResult({ ...parsedResult, patientName: e.target.value })}
                            style={{ marginLeft: '10px', marginBottom: '10px' }}
                        />
                    </label>

                    <h4>Medications</h4>
                    {parsedResult.medications.map((med, index) => (
                        <div key={index} style={{ marginBottom: '10px', padding: '10px', border: '1px solid #eee', background: 'white' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                <label>
                                    Name: <input value={med.name} onChange={e => {
                                        const newMeds = [...parsedResult.medications];
                                        newMeds[index].name = e.target.value;
                                        setParsedResult({ ...parsedResult, medications: newMeds });
                                    }} />
                                </label>
                                <label>
                                    Dosage: <input value={med.dosage} onChange={e => {
                                        const newMeds = [...parsedResult.medications];
                                        newMeds[index].dosage = e.target.value;
                                        setParsedResult({ ...parsedResult, medications: newMeds });
                                    }} />
                                </label>
                                <label>
                                    Freq: <input value={med.frequency} onChange={e => {
                                        const newMeds = [...parsedResult.medications];
                                        newMeds[index].frequency = e.target.value;
                                        setParsedResult({ ...parsedResult, medications: newMeds });
                                    }} />
                                </label>
                            </div>
                        </div>
                    ))}

                    <button onClick={handleSave} style={{ marginTop: '20px', padding: '10px 20px', backgroundColor: '#4CAF50', color: 'white', border: 'none', cursor: 'pointer' }}>
                        Save Prescription
                    </button>
                </div>
            )}

            <div>
                <h3>3. History</h3>
                {history.length === 0 ? <p>No prescriptions saved yet.</p> : (
                    <ul>
                        {history.map(p => (
                            <li key={p.id}>
                                <strong>{p.patientName}</strong> ({p.date})
                                <ul>
                                    {p.medications && p.medications.map((m, i) => (
                                        <li key={i}>{m.name} - {m.dosage} ({m.frequency})</li>
                                    ))}
                                </ul>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}

export default App;
