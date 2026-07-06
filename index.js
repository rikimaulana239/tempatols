function cariTool(){

let input=document
.getElementById("search")
.value.toLowerCase();

let card=document
.getElementsByClassName("tool-card");

for(let i=0;i<card.length;i++){

let teks=card[i]
.innerText
.toLowerCase();

if(teks.indexOf(input)>-1){

card[i].style.display="block";

}else{

card[i].style.display="none";

}

}

}