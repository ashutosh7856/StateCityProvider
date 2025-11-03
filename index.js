import express from "express"
import cors from "cors"
import csc from "country-state-city"

const app = express()
const PORT = 3000

app.use(cors())
app.use(express.json())

app.get("/api/states",async  (req, res) => {
  const states = await csc.State.getStatesOfCountry("IN")
  res.json(states);
});

app.get("/api/cities/:stateCode", async (req, res) => {
  const { stateCode } = req.params;
  const cities = await csc.City.getCitiesOfState("IN", stateCode); 
  res.json(cities);
});

app.listen(PORT, ()=>{
    console.log("Server statred")
})