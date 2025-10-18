import { pool } from "../conn.js";

export async function getAllUsers(){
    try{
        const consulta = await pool.query("SELECT * FROM usuario");
        const result = consulta.rows;

        return result;
    }catch(err){
        console.log(err)

        return [];
    }
}