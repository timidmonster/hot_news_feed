const { getHtml } = require("./http");
const cheerio = require("cheerio");


async function crawlDogdrip(){


const html = await getHtml("개드립", "https://www.dogdrip.net/?mid=dogdrip&sort_index=popular", "https://www.dogdrip.net/");
    const $ = cheerio.load(html);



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
