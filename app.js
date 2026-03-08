 express = require('express')
const app = express()
app.get('/hellow',(req,res)=>
{
    res.send('hi')
})
app.post('/',(req,res)=>
{
    res.send('created')
})



app.listen(3000,()=>
{
    console.log("Hellow world")
})
