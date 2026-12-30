const axios = require("axios");

const USER_AGENT =
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36";

// 사이트별 수집 결과를 한 줄 로그로 남기고, 차단/오류를 구분할 수 있는
// status/code를 에러에 실어 던진다. 본문은 로그에 남기지 않는다.
async function getHtml(site, url, referer) {
    const started = Date.now();
    let response;
    try {
        response = await axios.get(url, {
            headers: {
                "User-Agent": USER_AGENT,
                "Referer": referer,
                "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
                "Accept-Language": "ko-KR,ko;q=0.9,en-US;q=0.8"
            },
            timeout: 10000,
            validateStatus: () => true
        });
    } catch (error) {
        const ms = Date.now() - started;
        console.log(`[crawl] site=${site} status=0 ms=${ms} code=${error.code || "network"}`);
        error.site = site;
        error.status = 0;
        throw error;
    }

    const ms = Date.now() - started;
    const html = String(response.data);
    const mitigated = response.headers["cf-mitigated"];
    console.log(
        `[crawl] site=${site} status=${response.status} ms=${ms} bytes=${html.length}` +
        (mitigated ? ` cf-mitigated=${mitigated}` : "")
    );

    if (response.status !== 200 || mitigated === "challenge") {
        const error = new Error(
            mitigated === "challenge"
                ? `${site} Cloudflare 챌린지 (HTTP ${response.status})`
                : `${site} HTTP 오류: ${response.status}`
        );
        error.site = site;
        error.status = response.status;
        error.code = mitigated === "challenge" ? "cloudflare_challenge" : "http_error";
        throw error;
    }

    return html;
}

module.exports = { getHtml };
