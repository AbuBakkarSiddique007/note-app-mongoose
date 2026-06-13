import { Router } from "express";
import { Request, Response } from "express";
import Note from "../models/notes.model";


const notesRoute = Router()


// 2. fetch all notes
notesRoute.get("/", async (req: Request, res: Response) => {
    try {
        const notes = await Note.find().populate("user")

        res.status(200).json({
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
notesRoute.get("/:noteId", async (req: Request, res: Response) => {
    try {

        const noteId = req.params.noteId;
        const note = await Note.findById(noteId).populate("user");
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
        res.status(500).json({
            message: "Internal server error",
            error: error
        })
    }
})



// 1. add note:
notesRoute.post("/create-note", async (req: Request, res: Response) => {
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
        res.status(500).json({
            message: "Note creation failed",
            error: error
        })

    }

})


// 4. Update a note by ID:
notesRoute.patch("/:noteId", async (req: Request, res: Response) => {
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
notesRoute.delete("/:noteId", async (req: Request, res: Response) => {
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


export default notesRoute