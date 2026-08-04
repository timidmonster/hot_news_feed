const axios = require("axios");
const cheerio = require("cheerio");


async function getHtml(url){


    const response =
        await axios.get(url,{
            headers:{
                "User-Agent":
                "Mozilla/5.0"
            }
        });


    return response.data;

}



async function crawlTheqoo(){


    const html =
        await getHtml(
            "https://theqoo.net/hot"
        );


    const $ =
        cheerio.load(html);


    const result=[];


    $("td.title a")
    .slice(0,20)
    .each(function(){


        result.push({

            site:"더쿠",

            title:
            $(this).text().trim(),

            url:
            "https://theqoo.net"
            +
            $(this).attr("href")

        });


    });


    return result;

}




async function crawlAll(){


    return await crawlTheqoo();


}



module.exports={
    crawlAll
};