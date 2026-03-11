import express from 'express';
import cors from 'cors';
import User from './models/userModel.js';
import { ConnectToMongoDB } from './connections/mongo-db-connection.js';

const app = express();
app.use(cors());
app.use(express.json());
try {
    await ConnectToMongoDB();
} catch (error) {
    console.error('Failed to connect to MongoDB:', error);
    process.exit(1); 
}

app.get('/', async(req, res) => {
    const users = await User.find();
    res.json(users);
});

app.post('/users', async(req, res) => { 
    const { name, password } = req.body;

    try {
        const newUser = new User({ name, password });
        await newUser.save();
        res.status(201).json(newUser);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});