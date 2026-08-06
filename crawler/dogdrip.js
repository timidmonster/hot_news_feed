const axios = require("axios");
const cheerio = require("cheerio");


async function crawlDogdrip(){


    const response =
        await axios.get(

            "https://www.dogdrip.net/?mid=dogdrip&sort_index=popular",

            {

                headers:{

                    "User-Agent":
                    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36",

                    "Referer":
                    "https://www.dogdrip.net/",

                    "Accept":
                    "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",

                    "Accept-Language":
                    "ko-KR,ko;q=0.9,en-US;q=0.8",

                    "Cache-Control":
                    "no-cache",

                    "Pragma":
                    "no-cache"

                },

                timeout:10000

            }

        );



    const $ =
        cheerio.load(
            response.data
        );



    const result = [];



    $("div.ed.board-list ul li a")
    .each((i,el)=>{


        if(result.length >= 20)
            return;



        const title =
            $(el)
            .text()
            .trim();



        const href =
            $(el)
            .attr("href");



        if(!title || !href)
            return;



        result.push({

            site:"개드립",

            title:title,

            url:
            new URL(

                href,

                "https://www.dogdrip.net"

            ).href

        });


    });



    return result;


}



module.exports = {

    crawlDogdrip

};