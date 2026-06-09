import { Request, Response, Router } from "express";
import User from "../models/user.model";

const userRoutes = Router()

userRoutes.post("/create-user", async (req: Request, res: Response) => {
    try {

        const body = req.body
        const user = await User.create(body)

        res.status(201).json({
            message: "User created successfully",
            data: user
        })
    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "User creation failed",
            error: error
        })
    }
})

userRoutes.get("/:userId", async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId
        const user = await User.findById(userId)

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        res.status(200).json({
            message: "User fetched successfully",
            data: user
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "User fetching failed",
            error: error
        })
    }
})


userRoutes.get("/all-users", async (req: Request, res: Response) => {
    try {

        const users = await User.find()

        res.status(200).json({
            message: "Users fetched successfully",
            data: users
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Users fetching failed",
            error: error
        })
    }
})

userRoutes.patch("/:userId", async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId
        const updatedBody = req.body

        const user = await User.findByIdAndUpdate(userId, updatedBody, {
            new: true
        })


        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        res.status(200).json({
            message: "User updated successfully",
            data: user
        })


    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "User update failed",
            error: error
        })
    }
})

userRoutes.delete("/:userId", async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId
        const user = await User.findByIdAndDelete(userId)


        res.status(200).json({
            message: "User deleted successfully",
            data: user
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "User deletion failed",
            error: error
        })
    }
})

export default userRoutes