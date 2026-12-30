const cheerio = require("cheerio");
const { getHtml } = require("./http");

// 이토렌트: 목록 30개 + 페이지 내 인기글 20개를 합쳐 40개 (페이지네이션은 서버 응답이 동일함)
async function crawlEtoland() {
    const html = await getHtml("이토렌트", "https://etoland.co.kr/b/freebbs/list", "https://etoland.co.kr/");
    const $ = cheerio.load(html);
    const result = [];
    const seen = new Set();

    $("span.label-m.subject, span.body-m.subject").each((i, el) => {
        if (result.length >= 40) return;
        const link = $(el).closest("a");
        const title = $(el).text().trim();
        const href = link.attr("href");
        if (!title || !href) return;
        const url = new URL(href, "https://etoland.co.kr").href;
        if (seen.has(url)) return;
        seen.add(url);
        result.push({ site: "이토렌트", title, url });
    });

    return result;
}

module.exports = { crawlEtoland };
