const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"Jk@010997",
    database:"calculator_db"
});

db.connect(err => {

    if(err){
        console.log(err);
        return;
    }

    console.log("Database Connected");
});

app.post("/calculate",(req,res)=>{

    const { expression } = req.body;

    let result;

    try{
        result = eval(expression);
    }
    catch{
        return res.status(400).json({
            error:"Invalid Expression"
        });
    }

    db.query(
        "INSERT INTO calculations(expression,result) VALUES (?,?)",
        [expression,result],
        err => {

            if(err){
                return res.status(500).json(err);
            }

            res.json({ result });
        }
    );
});

app.get("/history",(req,res)=>{

    db.query(
        "SELECT * FROM calculations ORDER BY id DESC",
        (err,data)=>{

            if(err){
                return res.status(500).json(err);
            }

            res.json(data);
        }
    );
});

app.listen(5000,()=>{
    console.log("Server Running");
});