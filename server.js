const express = require('express');

const app = express();
// Middleware
app.use(express.json());

//Routes
app.use("/api/developers", require("./routes/developerRoutes"));

const POST = process.env.PORT || 5000
app.listen(PORT,()=>{
    console.log(`Server running at http://localhost:${PORT}`);
});

