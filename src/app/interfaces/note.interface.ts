interface INote {
    title: string
    content: string
    category: "Work" | "Study" | "Personal" | "Shopping" | "Health"
    pinned: boolean
    tags: {
        label: string
        color: string
    }
}

export default INote;