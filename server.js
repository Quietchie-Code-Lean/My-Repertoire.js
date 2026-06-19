import express from 'express';
import songRoutes from './src/routes/songRoutes.js'
import fs from 'fs';


const server = express();

const PORT = 5175;

//Middlewares
server.use(express.json());
server.use(express.static("public"));


server.get("/", (req, res) =>{
    res.send(`Server is running correctly on PORT:${PORT} from the root path`)
})


server.use("/canciones", songRoutes);


server.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT} within the port: `, PORT)

})