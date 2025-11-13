const content1 = document.getElementById("content1");
const content2 = document.getElementById("content2");
const content3 = document.getElementById("content3");
const input1 = document.getElementById("input1");
const button1 = document.getElementById("button1");

let wantedList = ['Peter', 'Mehmet', 'Igor'];
let arrestList = [];
let freeList = [];

function init(){
    getData();
    render1();
    render2();
    render3();
}

function render1(){
    content1.innerHTML = "";
    for(let i = 0; i < wantedList.length; i++) {
        content1.innerHTML += `<p>${wantedList[i]}<button onclick="addContent2(${i})">Arrested</button></p>`;
    }
}

function render2(){
    content2.innerHTML = "";
    for(let i = 0; i < arrestList.length; i++) {
        content2.innerHTML += `<p>${arrestList[i]}<button onclick="addContent3(${i})">Free</button></p>`;
    }
}

function render3(){
    content3.innerHTML = "";
    for(let i = 0; i < freeList.length; i++) {
        content3.innerHTML += `<p>${freeList[i]}<button onclick="topPlayer(${i})">Back in business</button></p>`;
    }
}


function addContent1(){
    let inputValue1 = input1.value;
    if( inputValue1 != ""){
        wantedList.unshift(inputValue1);
    }

    takeData();

    render1();
    inputValue1 = "";
}


function addContent2(a){
    let b = wantedList.splice(a, 1);
    arrestList.unshift(b);
    render1();
    render2();
}

function addContent3(a){
    let c = arrestList.splice(a, 1);
    freeList.unshift(c);
    render2();
    render3();
}

function topPlayer(z){
    let d = freeList.splice(z, 1);
    wantedList.unshift(d);
    render1();
    render3();
}





function takeData(){
    localStorage.setItem("names", JSON.stringify(wantedList));
}

function getData(){
    let newOne = JSON.parse(localStorage.getItem("names"));
    if(null != newOne) {
        wantedList = newOne;
    }
}


