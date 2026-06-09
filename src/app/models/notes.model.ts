import mongoose from "mongoose";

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
},

    {
        versionKey: false,
        timestamps: true
    }
)

// b. Create a model from the schema:
export const Note = mongoose.model("Note", noteSchema);