function uppercase(){

let text=document.getElementById("teks").value;

document.getElementById("hasil").value=text.toUpperCase();

}

function lowercase(){

let text=document.getElementById("teks").value;

document.getElementById("hasil").value=text.toLowerCase();

}

function titlecase(){

let text=document.getElementById("teks").value.toLowerCase();

let hasil=text.replace(/\b\w/g,function(h){
return h.toUpperCase();
});

document.getElementById("hasil").value=hasil;

}

function sentencecase(){

let text=document.getElementById("teks").value.toLowerCase();

if(text.length>0){

text=text.charAt(0).toUpperCase()+text.slice(1);

}

document.getElementById("hasil").value=text;

}

function copyHasil(){

let hasil=document.getElementById("hasil");

hasil.select();

hasil.setSelectionRange(0,99999);

document.execCommand("copy");

alert("Teks berhasil disalin!");

}