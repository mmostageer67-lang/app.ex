 express = require('express')
const app = express()

app.get('/hellow',(req,res)=>
{
    res.send('hi')
})




app.listen(3000,()=>
{
    console.log("Hellow world")
})
