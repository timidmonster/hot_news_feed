const axios = require("axios");
const cheerio = require("cheerio");


async function crawlDogdrip(){


const url = "https://www.dogdrip.net/?mid=dogdrip&sort_index=popular";

const response = await axios.get(url, {
    headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/139.0.0.0 Safari/537.36",
        "Referer": "https://www.dogdrip.net/",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "ko-KR,ko;q=0.9,en-US;q=0.8"
    },
    timeout: 10000,
    validateStatus: () => true
});

console.log("개드립 HTTP 상태:", response.status);
console.log("개드립 응답 서버:", response.headers.server);
console.log("개드립 응답 내용:", String(response.data).slice(0, 500));

if (response.status !== 200) {
    throw new Error(`개드립 HTTP 오류: ${response.status}`);
}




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
