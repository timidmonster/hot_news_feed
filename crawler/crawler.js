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


    const result =
        await Promise.all([

            crawlTheqoo(),

            crawlDogdrip(),

            crawlEtoland(),

            crawlRuliweb(),

            crawlTodayHumor()

        ]);



    return result.flat();


}



module.exports = {
    crawlAll
};