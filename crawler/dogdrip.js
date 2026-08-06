const axios = require("axios");
const cheerio = require("cheerio");



async function crawlDogdrip(){


    const response =
        await axios.get(

            "https://www.dogdrip.net/?mid=dogdrip&sort_index=popular",

            {

                headers: {

                    "User-Agent":
                    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36",

                    "Accept-Language":
                    "ko-KR,ko;q=0.9"

                },

                timeout:10000

            }

        );



    const $ =
        cheerio.load(
            response.data
        );



    const result=[];



    $("#main > div > div.eq.section.secontent.background-color-content > div > div.ed.board-list > ul > li")
    .each((i,el)=>{


        if(result.length >= 20)
            return;



        const a =
            $(el)
            .find("a")
            .first();



        if(!a.length)
            return;



        const title =
            a.text()
            .trim();



        if(!title)
            return;



        const href =
            a.attr("href");



        if(!href)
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