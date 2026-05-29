import dotenv from 'dotenv'
import { app } from  './app'

dotenv.config()

const port = process.env.port 

app.listen(port, () =>{
    console.log(`Comminication Hub Backend is running on port ${port}`)
})