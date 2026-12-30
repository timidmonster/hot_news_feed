const cheerio = require("cheerio");
const { getHtml } = require("./http");

// 개드립 인기글, 20개씩 2페이지
async function crawlDogdrip() {
    const result = [];
    const seen = new Set();
    for (const page of [1, 2]) {
        const html = await getHtml(
            "개드립",
            `https://www.dogdrip.net/?mid=dogdrip&sort_index=popular&page=${page}`,
            "https://www.dogdrip.net/"
        );
        const $ = cheerio.load(html);
        $("div.ed.board-list ul li a").each((i, el) => {
            if (result.length >= 40) return;
            const title = $(el).text().trim();
            const href = $(el).attr("href") || "";
            if (!title || !/\/dogdrip\/\d+/.test(href)) return;
            const url = new URL(href, "https://www.dogdrip.net").href;
            const key = url.split("?")[0];
            if (seen.has(key)) return;
            seen.add(key);
            result.push({ site: "개드립", title, url });
        });
    }
    return result;
}

module.exports = { crawlDogdrip };
