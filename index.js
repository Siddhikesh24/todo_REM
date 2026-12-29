require("dotenv").config();
const express = require("express");
const cors = require("cors");
const {MongoClient, Collection, ObjectId} = require("mongodb");

const PORT = process.env.PORT || 9000
const URL = process.env.URL
const DATABASE = process.env.DATABASE
const COLLECTION = process.env.COLLECTION

const app = express();
app.use(cors());
app.use(express.json());



app.post("/st", async (req,res)=>{
    //2nd approach
    // const { name, title, review } = req.body;
    // const con = new MongoClient(URL);

    // try {
    //     await con.connect();
    //     const coll = con.db(DATABASE).collection(COLLECTION);
    //     const response = await coll.insertOne({ name, title, review });
    //     res.status(201).json(response);
    // } catch (error) {
    //     console.error("Failed to save review:", error);
    //     res.status(500).json({ error: "Failed to save review" });
    // } finally {
    //     await con.close();
    // }

    
    const con = new MongoClient(URL);
    const db = con.db(DATABASE);
    const coll = db.collection(COLLECTION);


    const doc = {"task":req.body.task};

    coll.insertOne(doc)
    .then(response=>{
        res.send(response);
    }).catch(err=>{
        res.send(err);
    });
});

app.get("/gt", async (req,res)=>{
    //2nd approach
    // try {
    //     await con.connect();
    //     const coll = con.db(DATABASE).collection(COLLECTION);
    //     const response = await coll.find().toArray();
    //     res.json(response);
    // } catch (error) {
    //     console.error("Failed to load reviews:", error);
    //     res.status(500).json({ error: "Failed to load reviews" });
    // } finally {
    //     await con.close();
    // }

    const con = new MongoClient(URL);
    const db = con.db(DATABASE);
    const coll = db.collection(COLLECTION);

    coll.find().toArray()
    .then(response=>{
        res.send(response);
    }).catch(err=>{
        res.send(err);
    });
});

app.delete("/dt", async (req,res)=>{
    const con = new MongoClient(URL);
    const db = con.db(DATABASE);
    const coll = db.collection(COLLECTION);

    const doc = {"_id":new ObjectId(req.body._id)}
    coll.deleteOne(doc)
    .then(response=>{
        res.send(response);
    }).catch(err=>{
        res.send(err);
    });
});


app.listen(PORT,()=>{
    console.log("ready @ " + PORT);
});
