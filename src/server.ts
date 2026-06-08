import mongoose from "mongoose";
import app from "./app";
const port = 3000;


async function main() {
    try {
        console.log("Start");

        await mongoose.connect(`mongodb+srv://${process.env.USER_NAME}:${process.env.PASSWORD}@cluster0.p62hq.mongodb.net/${process.env.USER_NAME}`);

        console.log('Connected to MongoDB');


        app.listen(port, () => {
            console.log(`Server is running on http://localhost:${port}`);
        });
    } catch (error) {
        console.log(error);
    }
}

main();