import mongoose, { Schema } from "mongoose";
import INote from "../interfaces/note.interface";

// a. Create Note Schema:
const noteSchema = new mongoose.Schema<INote>({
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
    },
    user: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
},

    {
        versionKey: false,
        timestamps: true
    }
)

// b. Create a model from the schema:
const Note = mongoose.model<INote>("Note", noteSchema);

// c. Export the model:
export default Note;