import express from 'express';
import mongoose from "mongoose";
import forumRoutes from "./routes/forumRoutes.js";
import config from "./configuration/config.js";

const app = express();

app.use(express.json());

app.use('/forum', forumRoutes);

app.use((req, res) => res.status(404).type('text/plain; charset=utf-8').send('Not found'));

//FixME
const connectDB = async () => {
    try {
        await mongoose.connect(config.mongodb.uri, {
            dbName: config.mongodb.db.dbName
        });
        console.log('Connected to MongoDB');
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
    }
};

async function startServer() {
    await connectDB();
    app.listen(config.port, () => console.log(`Server is running on port ${config.port}. Press Ctrl+C to stop.`));
}

startServer();