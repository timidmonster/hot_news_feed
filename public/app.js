const BOX_IDS = {
    "웃긴대학": "humoruniv",
    "개드립": "dogdrip",
    "이토렌트": "etoland",
    "루리웹": "ruliweb",
    "오유": "todayhumor"
};

function renderMessage(box, text) {
    const div = document.createElement("div");
    div.className = "item";
    div.textContent = text;
    box.appendChild(div);
}

async function loadNews() {
    const boxes = {};
    for (const [site, id] of Object.entries(BOX_IDS)) {
        boxes[site] = document.getElementById(id);
        if (boxes[site]) boxes[site].textContent = "";
    }

    let data;
    try {
        const response = await fetch("/api/news");
        data = await response.json();
    } catch (error) {
        console.error(error);
        Object.values(boxes).forEach((box) => box && renderMessage(box, "불러오지 못했습니다."));
        return;
    }

    // 구버전 API(배열)와 신버전({items, sources}) 모두 받는다.
    const items = Array.isArray(data) ? data : data.items || [];
    const sources = Array.isArray(data) ? [] : data.sources || [];

    for (const item of items) {
        const box = boxes[item.site];
        if (!box) continue;
        const div = document.createElement("div");
        div.className = "item";
        const link = document.createElement("a");
        link.href = item.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = item.title;
        div.appendChild(link);
        box.appendChild(div);
    }

    for (const source of sources) {
        const box = boxes[source.site];
        if (!box) continue;
        if (!source.ok && source.count === 0) {
            renderMessage(box, source.code === "cloudflare_challenge"
                ? "수집이 차단돼 있어요 (Cloudflare)."
                : "수집에 실패했어요.");
        } else if (source.stale) {
            renderMessage(box, "이전 결과를 보여주는 중이에요.");
        } else if (source.count === 0) {
            renderMessage(box, "가져온 글이 없어요.");
        }
    }
}

document.getElementById("reload")?.addEventListener("click", loadNews);
loadNews();
