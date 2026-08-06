const express = require("express");

const {
    crawlAll
} = require("./crawler");


const app = express();


app.use(
    express.static("public")
);



app.get("/api/news", async(req,res)=>{


    try{


        const result =
            await crawlAll();


        res.json(result);


    }catch(e){


        console.error(e);


        res.status(500)
        .json({
            error:e.message
        });


    }


});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server started on ${PORT}`);
});