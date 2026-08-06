const axios = require("axios");
const cheerio = require("cheerio");



async function crawlTodayHumor(){


    const response =
        await axios.get(

"https://www.todayhumor.co.kr/board/list.php?table=bestofbest"

        );



    const $ =
        cheerio.load(
            response.data
        );



    const result=[];



    $("td.subject a")
    .each((i,el)=>{


        if(result.length >=20)
            return;



        const title =
            $(el)
            .text()
            .trim();



        if(!title)
            return;



        result.push({

            site:"오유",

            title,

            url:
            new URL(

                $(el).attr("href"),

                "https://www.todayhumor.co.kr"

            ).href

        });


    });



    return result;


}



module.exports={
    crawlTodayHumor
};