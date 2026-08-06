const express = require("express");


const {
    crawlAll
} = require("./crawler/crawler");



const app = express();



app.use(
    express.static("public")
);




app.get(
    "/api/news",
    async(req,res)=>{


        try{


            const result =
                await crawlAll();



            res.json(result);



        }catch(error){


            console.error(error);



            res.status(500)
            .json({

                error:
                error.message

            });


        }


    }

);




const PORT =
process.env.PORT || 3000;



app.listen(
    PORT,
    ()=>{


        console.log(
            `Server started : ${PORT}`
        );


    }
);