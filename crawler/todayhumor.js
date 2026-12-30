const { getHtml } = require("./http");
const cheerio = require("cheerio");


async function crawlTodayHumor(){


    const html = await getHtml("오유", "https://www.todayhumor.co.kr/board/list.php?table=bestofbest", "https://www.todayhumor.co.kr/");
    const $ = cheerio.load(html);



    const result = [];



    $("td.subject a")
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

            site:"오유",

            title:title,

            url:
            new URL(

                href,

                "https://www.todayhumor.co.kr"

            ).href

        });


    });



    return result;


}



module.exports = {

    crawlTodayHumor

};