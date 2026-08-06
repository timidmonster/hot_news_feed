const {
    crawlTheqoo
} = require("./theqoo");


const {
    crawlDogdrip
} = require("./dogdrip");


const {
    crawlEtoland
} = require("./etoland");


const {
    crawlRuliweb
} = require("./ruliweb");


const {
    crawlTodayHumor
} = require("./todayhumor");




async function crawlAll(){


    const tasks = [

        crawlTheqoo(),

        crawlDogdrip(),

        crawlEtoland(),

        crawlRuliweb(),

        crawlTodayHumor()

    ];



    const result =
        await Promise.allSettled(tasks);



    const news = [];



    result.forEach(item=>{


        if(item.status === "fulfilled"){


            news.push(
                ...item.value
            );


        }else{


            console.error(
                "crawler failed:",
                item.reason.message
            );


        }


    });



    return news;


}



module.exports = {

    crawlAll

};