const { getHtml } = require("./http");
const cheerio = require("cheerio");


async function crawlEtoland(){


    const html = await getHtml("이토렌트", "https://etoland.co.kr/b/freebbs/list", "https://etoland.co.kr/");
    const $ = cheerio.load(html);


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