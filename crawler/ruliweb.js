const { getHtml } = require("./http");
const cheerio = require("cheerio");



async function crawlRuliweb(){


    const html = await getHtml("루리웹", "https://bbs.ruliweb.com/best/humor_only?orderby=best_id", "https://bbs.ruliweb.com/");
    const $ = cheerio.load(html);



    const result=[];



    $("#best_body td.subject a")
    .each((i,el)=>{


        if(result.length >=20)
            return;



        const title =
            $(el)
            .find(".text_over")
            .text()
            .trim();



        if(!title)
            return;



        result.push({

            site:"루리웹",

            title,

            url:
            new URL(

                $(el).attr("href"),

                "https://bbs.ruliweb.com"

            ).href

        });



    });



    return result;


}



module.exports={
    crawlRuliweb
};