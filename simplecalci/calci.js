const button=document.querySelector('button')
button.addEventListener('click',operation)
let result=document.createElement('div')
result.id='result'
document.getElementById('box').appendChild(result)
function operation(){
    const input1=document.getElementById('num1')
    const num1=Number(input1.options[input1.selectedIndex].value)
    console.log(num1)
    const input2=document.getElementById('num2')
    const num2=Number(input2.options[input2.selectedIndex].value)
    console.log(num2+num1)
    const oprands=document.getElementById('operand')
    const opp=oprands.options[oprands.selectedIndex].value
    let value=0
    switch(opp){
        case '+':
            value=num1+num2
            break
        case '-':
            value=num1-num2
            break
        case '*':
            value=num1*num2
            break
        case '/':
            value=num1/num2
            break
    }
    let output=`${num1} ${opp} ${num2} = ${value}`
    document.getElementById('result').innerHTML=output
}