const express = require('express')

const app = express()

app.use(express.json())

const notes = []

//use to add something to the server
app.post('/notes',(req , res) =>{
    notes.push(req.body)
    res.send("note added successfully")
})

//use to get something from the server
app.get('/notes',(req , res)=>{
    res.send(notes)
})

//use to delete something from the server
app.delete('/notes/:index',(req , res)=>{
    const index = req.params.index
    delete notes[index]
    res.send("note deleted successfully")
})

//use to update something on the server
app.patch('/notes/:index',(req,res)=>{
    const index = req.params.index
    const description = req.body.description
    notes[index].description = description
    res.send("note updated successfully")
})

app.listen(3000, () => {
    console.log('server is running at localhost 3000')
})