const { crawlHumoruniv } = require("./humoruniv");
const { crawlDogdrip } = require("./dogdrip");
const { crawlEtoland } = require("./etoland");
const { crawlRuliweb } = require("./ruliweb");
const { crawlTodayHumor } = require("./todayhumor");

const SOURCES = [
    { site: "웃긴대학", crawl: crawlHumoruniv },
    { site: "개드립", crawl: crawlDogdrip },
    { site: "이토렌트", crawl: crawlEtoland },
    { site: "루리웹", crawl: crawlRuliweb },
    { site: "오유", crawl: crawlTodayHumor }
];

// 방문자마다 5개 사이트를 다시 크롤링하지 않도록 사이트별로 캐시한다.
// 수집이 실패하면 마지막 성공 결과를 stale로라도 보여준다.
const CACHE_TTL_MS = 5 * 60 * 1000;
const cache = new Map(); // site -> { items, at }
const failures = new Map(); // site -> { at, status } 실패도 캐시해 차단된 사이트를 계속 때리지 않는다
let inFlight = null;

async function crawlSource({ site, crawl }) {
    const cached = cache.get(site);
    const failure = failures.get(site);
    if (failure && Date.now() - failure.at < CACHE_TTL_MS) {
        return { ...failure.status, items: cached ? cached.items : [] };
    }
    if (cached && Date.now() - cached.at < CACHE_TTL_MS) {
        return { site, ok: true, count: cached.items.length, cached: true, items: cached.items };
    }
    try {
        const items = await crawl();
        if (items.length === 0) {
            // 200인데 0개면 차단이 아니라 셀렉터/구조 변경 가능성이 크다.
            console.log(`[crawl] site=${site} parsed=0`);
        }
        cache.set(site, { items, at: Date.now() });
        failures.delete(site);
        return { site, ok: items.length > 0, count: items.length, items };
    } catch (error) {
        console.error(`[crawl] site=${site} failed status=${error.status || 0} code=${error.code || "unknown"}: ${error.message}`);
        const status = {
            site,
            ok: false,
            count: cached ? cached.items.length : 0,
            stale: Boolean(cached),
            status: error.status || 0,
            code: error.code || "unknown",
            error: error.message
        };
        failures.set(site, { at: Date.now(), status });
        return { ...status, items: cached ? cached.items : [] };
    }
}

async function crawlAll() {
    if (inFlight) return inFlight;
    inFlight = (async () => {
        const results = await Promise.all(SOURCES.map(crawlSource));
        return {
            items: results.flatMap((r) => r.items),
            sources: results.map(({ items, ...status }) => status),
            fetchedAt: new Date().toISOString()
        };
    })();
    try {
        return await inFlight;
    } finally {
        inFlight = null;
    }
}

module.exports = { crawlAll };
