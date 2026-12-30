const cheerio = require("cheerio");
const { getHtml } = require("./http");

// 다음카페 인기글 (모바일 카페홈 인기글 목록)
async function crawlDaumCafe() {
    const html = await getHtml(
        "다음카페",
        "https://m.cafe.daum.net/",
        "https://m.cafe.daum.net/"
    );
    const $ = cheerio.load(html);
    const result = [];

    $("a.popular-list__link").each((i, el) => {
        if (result.length >= 20) return;
        const title = $(el).find(".popular-list__title").first().text().trim();
        const href = $(el).attr("href");
        if (!title || !href) return;
        result.push({
            site: "다음카페",
            title,
            url: new URL(href, "https://m.cafe.daum.net/").href
        });
    });

    return result;
}

module.exports = { crawlDaumCafe };
