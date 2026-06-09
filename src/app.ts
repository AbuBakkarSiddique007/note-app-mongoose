import dotenv from "dotenv";
dotenv.config();
import express, { Application, Request, Response } from "express";
import mongoose from "mongoose";
import { Note } from "./app/models/notes.model";
import notesRoute from "./app/controllers/notes.controller";
import userRoutes from "./app/controllers/user.controller";


const app: Application = express();

// Enable URL-encoded form data parsing
app.use(express.urlencoded({ extended: true }));

// Middleware to parse JSON bodies
app.use(express.json());

// notes routes:
app.use("/notes",notesRoute)

// user routes:
app.use("/users",userRoutes)

// Basic route
app.get('/', (req: Request, res: Response) => {
    res.send('Hello, TypeScript + Express!');
});



export default app;