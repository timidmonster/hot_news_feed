const cheerio = require("cheerio");
const { getHtml } = require("./http");

// 루리웹 베스트, 2페이지까지 합쳐 40개
async function crawlRuliweb() {
    const result = [];
    const seen = new Set();
    for (const page of [1, 2]) {
        const html = await getHtml(
            "루리웹",
            `https://bbs.ruliweb.com/best/humor_only?orderby=best_id&page=${page}`,
            "https://bbs.ruliweb.com/"
        );
        const $ = cheerio.load(html);
        $("#best_body td.subject a").each((i, el) => {
            if (result.length >= 40) return;
            const title = $(el).find(".text_over").text().trim();
            const href = $(el).attr("href");
            if (!title || !href) return;
            const url = new URL(href, "https://bbs.ruliweb.com").href;
            if (seen.has(url)) return;
            seen.add(url);
            result.push({ site: "루리웹", title, url });
        });
        if (result.length >= 40) break;
    }
    return result;
}

module.exports = { crawlRuliweb };
