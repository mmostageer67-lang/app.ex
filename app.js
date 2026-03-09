 express = require('express')
const app = express()
const user=[]
app.use(express.json())
app.get('/',(req,res)=>
{
    res.status(200).json({message:'get the data'})
})
app.post('/User',(req,res)=>
{
    user .push(req.body)
    res.status(201).json({message:'create the data'})
})



app.listen(3000,()=>
{
    console.log("Hellow world")
})
