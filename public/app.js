const MAX_POSTS = 20;



async function getHtml(url, encoding="utf-8"){


const proxy =
"https://api.allorigins.win/raw?url=";


    const response =
    await fetch(
        proxy +
        encodeURIComponent(url)
    );


    const buffer =
    await response.arrayBuffer();


    const decoder =
    new TextDecoder(encoding);


    return decoder.decode(buffer);

}



function stripHtml(str){

    return str
    .replace(/<[^>]*>/g,"")
    .replace(/&nbsp;/g," ")
    .trim();

}



// =================
// 더쿠
// =================

async function crawlTheqoo(){


    const html =
    await getHtml(
        "https://theqoo.net/hot"
    );


    const result=[];


    const regex =
    /<tr[^>]*>([\s\S]*?)<\/tr>/g;


    let row;


    while(
        (row=regex.exec(html))
        &&
        result.length < MAX_POSTS
    ){


        const match =
        row[1].match(
        /<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/
        );


        if(match){


            const title =
            stripHtml(match[2]);


            if(title.length>5){


                result.push({

                    title,

                    url:
                    new URL(
                    match[1],
                    "https://theqoo.net"
                    ).href

                });


            }

        }

    }


    return result;

}



// =================
// FM코리아
// =================

async function crawlFm(){


    const html =
    await getHtml(
    "https://www.fmkorea.com/index.php?mid=humor&sort_index=pop&order_type=desc"
    );


    const result=[];


    const regex =
    /<span[^>]*ellipsis-target[^>]*>(.*?)<\/span>/g;


    let match;


    while(
        (match=regex.exec(html))
        &&
        result.length < MAX_POSTS
    ){


        result.push({

            title:
            stripHtml(match[1]),

            url:
            "https://www.fmkorea.com"

        });


    }


    return result;

}



// =================
// 이토랜드
// =================

async function crawlEtoland(){


    const html =
    await getHtml(
    "https://etoland.co.kr/b/freebbs/list"
    );


    const result=[];


    const regex =
    /<span[^>]*subject[^>]*>(.*?)<\/span>/g;


    let match;


    while(
        (match=regex.exec(html))
        &&
        result.length < MAX_POSTS
    ){


        result.push({

            title:
            stripHtml(match[1]),

            url:
            "https://etoland.co.kr"

        });


    }


    return result;

}



function render(id, posts){


    const area =
    document.getElementById(id);


    area.innerHTML="";


    posts.forEach(post=>{


        const div =
        document.createElement("div");


        div.className="card";


        div.innerHTML=
        `
        <a href="${post.url}" target="_blank">
        ${post.title}
        </a>
        `;


        area.appendChild(div);


    });

}



async function load(){

    const response =
        await fetch("/api/news");


    const posts =
        await response.json();



    document
    .getElementById("theqoo")
    .innerHTML="";


    document
    .getElementById("fm")
    .innerHTML="";


    document
    .getElementById("etoland")
    .innerHTML="";



    posts.forEach(post=>{


        const div =
        document.createElement("div");


        div.className="card";


        div.innerHTML =
        `
        <a href="${post.url}" target="_blank">
        ${post.title}
        </a>
        `;


        if(post.site==="더쿠"){

            theqoo.appendChild(div);

        }


        if(post.site==="FM코리아"){

            fm.appendChild(div);

        }


        if(post.site==="이토랜드"){

            etoland.appendChild(div);

        }


    });

}


document
.getElementById("reload")
.onclick =
load;



load();