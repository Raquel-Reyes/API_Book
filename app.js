import express from "express";
import router from "./routers.js";
import books from "./database.js";

//Para ejecutar el framework
const app = express();
app.use(express.json());


app.use(router);

app.listen(
    3000, 
    ()=>{
        console.log('Servidor express funcionando');
    }
)