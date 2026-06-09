import dotenv from "dotenv";
dotenv.config();
import express, { Application, Request, Response } from "express";
import mongoose from "mongoose";


const app: Application = express();

// Enable URL-encoded form data parsing
app.use(express.urlencoded({ extended: true }));

// Middleware to parse JSON bodies
app.use(express.json());

// a. Create Note Schema:
const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },

    content: {
        type: String,
        default: ""
    },

    category: {
        type: String,
        enum: ["Work", "Study", "Personal", "Shopping", "Health"],
        default: "Personal"
    },

    pinned: {
        type: Boolean,
        default: false
    },

    tags: {
        label: {
            type: String,
            required: true
        },

        color: {
            type: String,
            default: "gray"
        }
    }
})

// b. Create a model from the schema:
const Note = mongoose.model("Note", noteSchema);




// Basic route
app.get('/', (req: Request, res: Response) => {
    res.send('Hello, TypeScript + Express!');
});


// 1. add note:
app.post("/notes/create-note", async (req: Request, res: Response) => {
    try {

        // 1. Approach: Manual Creation
        // const myNote = new Note({
        //     title: "Learning Mongoose!!!",
        //     tags: {
        //         label: "Mongoose"
        //     }
        // })

        // await myNote.save();


        // 2. Approach: Using "create" shorthand method 
        const body = req.body;
        console.log(body);

        const myNote = await Note.create(body)



        res.status(201).json({
            message: "Note created successfully",
            data: myNote
        })


    } catch (error) {
        console.log(error);


    }

})


// 2. fetch all notes
app.get("/notes", async (req: Request, res: Response) => {
    try {
        const notes = await Note.find()

        res.status(201).json({
            message: "Notes fetched successfully",
            data: notes
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal server error",
            error: error
        })
    }
})

// 3. Get single note by ID: 
app.get("/notes/:noteId", async (req: Request, res: Response) => {
    try {

        const noteId = req.params.noteId;
        const note = await Note.findById(noteId);
        // const note = await Note.findOne({ _id: noteId });

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            })
        }

        res.status(200).json({
            message: "Note fetched successfully",
            data: note
        })


    } catch (error) {
        console.log(error);

    }
})

// 4. Update a note by ID:
app.patch("/notes/:noteId", async (req: Request, res: Response) => {
    try {

        const noteId = req.params.noteId;
        const updatedBody = req.body;


        const note = await Note.findByIdAndUpdate(noteId, updatedBody, {
            new: true
        });

        // const note = await Note.findOneAndUpdate({ _id: noteId }, updatedBody, { new: true })
        // const note = await Note.findOne({ _id: noteId }, updatedBody, { new: true })


        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            })
        }


        res.status(200).json({
            message: "Note updated successfully",
            data: note
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal server error",
            error: error
        })


    }
})



// 5. Delete a note by ID:
app.delete("/notes/:noteId", async (req: Request, res: Response) => {
    try {

        const noteId = req.params.noteId;
        const note = await Note.findByIdAndDelete(noteId);

        // const note = await Note.findOneAndDelete({ _id: noteId });
        // const note = await Note.deleteOne({ _id: noteId });


        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            })
        }

        res.status(200).json({
            message: "Note deleted successfully",
            data: note
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal server error",
            error: error
        })

    }
})






export default app;