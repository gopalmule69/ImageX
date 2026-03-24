let input = document.querySelector('#searchInput');
let searchBtn = document.querySelector('.searchBtn');
let ul = document.querySelector('.imageUl');
let loading = document.querySelector('.loading');


const accesskey = 'tLEqfhraBa-jChHokfP5ISRVxd3JfF7I6VWc_4QN7wY';
let page = 1;
let keyward = "";

function download(imgurl) {
    fetch(imgurl)
        .then(res => res.blob())
        .then(file => {
            let a = document.createElement("a");
            a.href = URL.createObjectURL(file);
            a.download = new Date().getTime();
            a.click();
        })
        .catch(() => alert("failed download"));
}

async function getResponse() {
    keyward = input.value;
    let url = `https://api.unsplash.com/search/collections?page=${page}&query=${keyward}&client_id=${accesskey}&per_page=15`
    let response = await fetch(url);
    let data = await response.json();
    let result = data.results;
    if (page == 1) {
        ul.innerHTML = "";
    }
    loading.style.display = 'block';
    result.map((result) => {
        let li = document.createElement('li');
        li.classList.add('liItem')
        let html = `
        <img src="${result.preview_photos[0].urls.small}" alt="img" class="photo">
                <div class="userDeatil">
                    <div class="user">
                        <img src="cam.svg" alt="">
                        <span>${result.title}</span>
                    </div>
                    <div class="download" onclick=download('${result.preview_photos[0].urls.small}')>
                        <img src="download.svg" alt="">
                    </div>
                </div>`

        li.innerHTML = html;

        ul.appendChild(li)
    })
}

input.addEventListener("keyup", (e) => {
    page = 1;
    if (e.key == "Enter") {
        getResponse();
    }
})

searchBtn.addEventListener('click', () => {
    page = 1;
    getResponse();
})
loading.addEventListener('click', () => {
    page++;
    getResponse()
})

