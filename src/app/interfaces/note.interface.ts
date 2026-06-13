import { Types } from "mongoose"

interface INote {
    title: string
    content: string
    category: "Work" | "Study" | "Personal" | "Shopping" | "Health"
    pinned: boolean
    tags: {
        label: string
        color: string
    },
    user: Types.ObjectId
}

export default INote;