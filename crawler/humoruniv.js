const cheerio = require("cheerio");
const { getHtml } = require("./http");

// 웃긴대학 일간 베스트 (st=day), 20개씩 2페이지
async function crawlHumoruniv() {
    const result = [];
    const seen = new Set();
    for (const pg of [0, 1]) {
        const html = await getHtml(
            "웃긴대학",
            `https://web.humoruniv.com/board/humor/list.html?table=pds&st=day&pg=${pg}`,
            "https://web.humoruniv.com/"
        );
        const $ = cheerio.load(html);
        $(".li_sbj a").each((i, el) => {
            if (result.length >= 40) return;
            const title = $(el).find("span[id^='title_chk']").first().text().trim();
            const href = $(el).attr("href");
            if (!title || !href) return;
            const url = new URL(href, "https://web.humoruniv.com/board/humor/").href;
            if (seen.has(url)) return;
            seen.add(url);
            result.push({ site: "웃긴대학", title, url });
        });
    }
    return result;
}

module.exports = { crawlHumoruniv };
