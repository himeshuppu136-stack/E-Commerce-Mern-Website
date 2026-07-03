import { app } from "./app.js";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
    path: path.resolve(__dirname, "../.env")
});

import Connection from "./db/index.js";
Connection()
.then(
    async function (){
        await app.listen(process.env.PORT,() => {
            console.log(`app listening on port ${process.env.PORT}`)
        })
    }
)
.catch((err)=>{
    console.log(err)
})