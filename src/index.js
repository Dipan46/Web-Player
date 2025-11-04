import dotenv from 'dotenv'
import connectDB from "./db/index.js";

dotenv.config({
    path: "./env"
})

connectDB().then(() => {
    app.listen(process.env.PORT, () => {
        console.log(`Server is running at PORT: ${process.env.PORT}`);

    });
}).catch((err) => {
    console.log("MongoDB Connection Failed!", err);
})






/*
import express from "exoress";
const app = express();

(async () => {
    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
        app.on("error", (error) => {
            console.error("ERROR:", error);
            throw error;
        })
        app.listen(process.env.PORT, () => {
            console.log("PORT: ", PORT);

        })
    } catch (error) {
        console.error("ERROR:", error);
        throw error;
    }
})()
*/