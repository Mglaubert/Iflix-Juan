import express from "express";
import { getAllUsers } from "./db/models/userModels.js";
import cors from 'cors';

const APP = express();
const PORT = 3000;

APP.use(express.json());
APP.use(cors());

APP.get('/', async (req, res) => {
    try{
        const users = await getAllUsers();

        res.status(200).json(users);
    }catch(err){
        res.status(500).json({mensagem: "deu prego"});
    }

});

APP.listen(PORT, () => {
    console.log("Servidor rodando em:", "http://localhost:3000");
});