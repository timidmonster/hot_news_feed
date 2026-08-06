const axios = require("axios");
const cheerio = require("cheerio");


async function crawlEtoland(){


    const response =
        await axios.get(
            "https://etoland.co.kr/b/freebbs/list"
        );


    const $ =
        cheerio.load(
            response.data
        );


    const result=[];



    $("span.label-m.subject")
    .each((i,el)=>{


        if(result.length >= 20)
            return;



        const link =
            $(el).closest("a");



        if(!link.length)
            return;



        const title =
            $(el)
            .text()
            .trim();



        if(!title)
            return;



        result.push({

            site:"이토렌트",

            title,

            url:
            new URL(

                link.attr("href"),

                "https://etoland.co.kr"

            ).href

        });


    });



    return result;


}



module.exports={
    crawlEtoland
};