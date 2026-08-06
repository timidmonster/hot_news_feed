const express = require("express");

const {
    crawlAll
} = require("./crawler/crawler");


const app = express();



/*
    public 폴더 서비스
*/
app.use(
    express.static("public")
);



/*
    API
*/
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

                error:error.message

            });


        }


    }
);



/*
    Render가 PORT 자동 지정
*/
const PORT =
process.env.PORT || 3000;



app.listen(
    PORT,
    ()=>{

        console.log(
            `Server started on ${PORT}`
        );

    }
);