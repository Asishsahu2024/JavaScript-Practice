// accessing

let heading=document.getElementById('heading1')
console.dir(heading)

let heading2=document.getElementsByClassName('heading')
console.dir(heading2)
console.log(heading2)

let para=document.getElementsByTagName('p')
console.dir(para)

let element=document.querySelector('p')  // it gives first element
console.dir(element)

let elements=document.querySelectorAll('p')  // it give all elements
console.dir(elements)

let element2=document.querySelector('#heading1')
console.dir(element2)


// deleting changing and updating
let res=document.querySelector('div')
console.log(res.innerText)

let res2=document.querySelector('div').innerHTML
console.log(res2)

let res3=document.querySelector('h2')
console.log(res3)
console.log(res3.innerText)
res3.innerText=res3.innerText+'       From National college student'

let res4=document.querySelectorAll('.container2')
console.log(res4)
res4[0].innerText='Asish'
res4[1].innerText='Kumar'
res4[2].innerText='Sahu'
console.log(res4[1].innerText)
