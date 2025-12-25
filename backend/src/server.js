const express = require('express');
const dotenv = require('dotenv').config();
const cors = require('cors');
const port = process.env.LISTEN_PORT || 3000;
const app = express();
const siswaRoutes = require('./routes/siswaRoutes')

app.use(cors());// pakai cors untuk allow fetch beda domain
app.use(express.json()); // pakai middleware parsing json.

app.use('/api/siswa', siswaRoutes);

app.get('/', (req,res)=>{
    return res.json({message: `SERVER BERJALAN DDI PORT ${port}, GUNAKAN PREFIX   /api/siswa  !`});
});

app.use((err,req,res,next)=>{
    console.error(err.stack);
    return res.status(err.status || 500).json({status: "error", message: err.message || "internal server error"});
}); // pakai global error handling


app.listen(port, ()=>{
    console.log(`SERVER BERJALAN DI PORT ${port}`);
});