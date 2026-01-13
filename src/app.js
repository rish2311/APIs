// Entry point of the (express app) which sets middleware

import express from 'express';
import userRoutes from './routes/user.Routes.js';

const app = express();
app.use(express.json());
app.use("/users", userRoutes);

export default app;

