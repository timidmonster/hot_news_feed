const cheerio = require("cheerio");
const { getHtml } = require("./http");

// 웃긴대학 일간 베스트 (st=day)
async function crawlHumoruniv() {
    const html = await getHtml(
        "웃긴대학",
        "https://web.humoruniv.com/board/humor/list.html?table=pds&st=day&pg=0",
        "https://web.humoruniv.com/"
    );
    const $ = cheerio.load(html);
    const result = [];

    $(".li_sbj a").each((i, el) => {
        if (result.length >= 20) return;
        const title = $(el).find("span[id^='title_chk']").first().text().trim()
            || $(el).clone().children().remove().end().text().trim();
        const href = $(el).attr("href");
        if (!title || !href) return;
        result.push({
            site: "웃긴대학",
            title,
            url: new URL(href, "https://web.humoruniv.com/board/humor/").href
        });
    });

    return result;
}

module.exports = { crawlHumoruniv };
