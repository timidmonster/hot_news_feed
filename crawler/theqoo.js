const { getHtml } = require("./http");
const cheerio = require("cheerio");



async function crawlTheqoo(){


    const html = await getHtml("더쿠", "https://theqoo.net/hot", "https://theqoo.net/");
    const $ = cheerio.load(html);



    const result=[];



    $("#bd_2842877099_0 > div > table > tbody > tr")
    .each((i,el)=>{


        if(result.length >=20)
            return;



        if(i < 6)
            return;



        const a =
            $(el)
            .find(
                "td.title > a:nth-child(1)"
            );



        if(!a.length)
            return;



        const title =
            a.text()
            .trim();



        const url =
            new URL(

                a.attr("href"),

                "https://theqoo.net"

            ).href;



        result.push({

            site:"더쿠",

            title,

            url

        });



    });



    return result;


}



module.exports={
    crawlTheqoo
};