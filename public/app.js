async function loadNews(){


    console.log("loadNews 시작");



    const response =
        await fetch("/api/news");



    const result =
        await response.json();



    console.log(result);



    const box = {


        "더쿠":
        document.getElementById("theqoo"),


        "개드립":
        document.getElementById("dogdrip"),


        "이토렌트":
        document.getElementById("etoland"),


        "루리웹":
        document.getElementById("ruliweb"),


        "오유":
        document.getElementById("todayhumor")

    };



    Object.values(box)
    .forEach(el=>{

        if(el)
            el.innerHTML="";

    });



    result.forEach(item=>{


        const div =
        document.createElement("div");



        div.className="item";



        div.innerHTML = `

        <a href="${item.url}" target="_blank">

        ${item.title}

        </a>

        `;



        if(box[item.site]){


            box[item.site]
            .appendChild(div);


        }


    });


}



loadNews();