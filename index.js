const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json())

app.get('/api/weather', async (req,res)=>{
    const{city}=req.query;

    try{
          const response = await fetch(
            `https://api.weatherapi.com/v1/forecast.json?key=${process.env.API_KEY}&q=${city}&days=7`)
        const data = await response.json();
        res.json(data);

        if(!response.ok){
            console.log('Weather API responded with status', response.status)
            return res.status(response.status).json({error:'Failed to fetch from server.'})
        }
   
   
        } catch(e){
        console.error('Weather API error:', 0);
        res.status(500).json({error: 'Erroe fetcing weather data'})
    }
})
app.listen(PORT, () => {
 console.log('Server running on port', PORT)
})