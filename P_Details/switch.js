const button=document.querySelector('button')
button.addEventListener('click',display)
let result=document.createElement('div')
    result.id='result'
    document.getElementById('box').appendChild(result)
function display(){
  
    const input=document.getElementById('input')
    const city=input.options[input.selectedIndex].value
    console.log(city)
    let literacy=0,population=0,language=''
    

    switch(city){
        case 'Chennai':
            literacy=90.8
            population=9435932
            language='Tamil'
            break
        case 'Bangalore':
            literacy=87.8
            population=92342374
            language='Kanada'
            break
        case 'Delhi':
            literacy=94.8
            population=10232322
            language='Hindi'
            break
        case 'Pondicherry':
            literacy=89.8
            population=6234343
            language='Tamil'
            break
        
    }
    let text=`The indian city ${city} as population ${population}. Language spoken is ${language} and literacy rate is ${literacy}%.`
    document.getElementById('result').innerHTML=text
}