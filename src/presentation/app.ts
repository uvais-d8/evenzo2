// @ts-ignore
import express from 'express';
import type { Request, Response } from 'express';
// @ts-ignore
import cors from 'cors';
import * as dotenv from 'dotenv';
// Use the .js extension even though the file is .ts
import authRouter from './routes/authRouter';
import { connectDB } from '../infrastructure/database/connection';

dotenv.config();

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.get('/', (req: Request, res: Response) => { 
  res.send('Evenzo2 API is running');
});

app.use('/api/auth', authRouter);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
// Trigger restart