const express = require("express")
const api = express()
const {mongoClient, MongoClient} = require("mongodb")
const dotenv = require("dotenv")
dotenv.config()
const url = process.env.DATABASE_URL
const ObjectId = require("mongodb").ObjectId
const client = new MongoClient(url)

let collection
api.use(express.static("public"))
api.set("view engine","ejs")
api.use(express.urlencoded({extended:true}))

api.get("/index",(req,res)=>{
    res.render("index.ejs")
})

//criar um novo cadastro

api.post("/show",async (req,res)=>{
    await collection.insertOne({
        nome: req.body.nome,
        email: req.body.email,
        senha: req.body.senha
    })
    res.redirect("/show")
})
api.get("/show",async (req,res)=>{
    const crud =await collection.find().toArray()
    res.render("show.ejs",{crud})
})
api.post("/edit/:id", async (req,res)=> {
    await collection.updateOne(
        {_id: new ObjectId(req.params.id)},
        {
            $set:{
                nome: req.body.nome,
                email: req.body.email,
                senha: req.body.senha
            }
        }
    )
    res.redirect("/show")
})
//vizualizar o editor
api.get("/edit/:id", async (req,res)=>{
    const crud = await collection.findOne({_id: new ObjectId(req.params.id)})
    res.render("edit.ejs",{crud})
})

//delete
api.get("/delete/:id", async (req,res)=>{
    await collection.deleteOne({_id: new ObjectId(req.params.id)})
    res.redirect("/show")
})

//criar o servidor e iniciar o servidor e banco

async function iniciar(){
    await client.connect()
    const db = client.db("Guardalink")
    collection = db.collection("crud")
    console.log("Conectado ao banco de dados")
    const port = process.env.PORT || 3000
    api.listen(port,function(){
        console.log(`Servidor rodando na porta ${port}`)
    }
)
}
iniciar().catch(function (erro){
    console.error("Erro ao iniciar o servidor:" + erro)
})
