const btm=document.getElementById('button')
const clrtext=document.getElementById('text')
const bg=document.getElementById('bg')

let hex=[0,1,2,3,4,5,6,7,8,9,'A','B','C','D','E','F']

btm.addEventListener('click',background)

function background(){
 let hexclr = '#'
 for(i=1;i<=6;i++){
    hexclr +=random()
 }
 bg.style.backgroundColor=hexclr
 clrtext.innerHTML=hexclr
 clrtext.style.color=hexclr
//  btm.style.backgroundColor=hexclr
 
}


function random(){
    let num=Math.floor(Math.random()*16)
    return hex[num]
}