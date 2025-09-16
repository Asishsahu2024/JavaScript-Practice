let div=document.querySelector('div')
console.log(div)
console.log(div.getAttribute('id'))
div.setAttribute('id','divbox')
div.setAttribute('class','box')

//style

let styl=document.getElementById('divbox')
console.log(styl)
styl.style.backgroundColor='red'

//

let butt=document.createElement('Button')
butt.innerText='click me'
document.querySelectorAll('body')[0].append(butt)

let head=document.createElement('h1')
head.innerText='This is the first line'
document.querySelector('body').prepend(head)  
// we have also after(ele). before(ele), appendChild(ele), removeChild(ele), remove(ele)

let div2=document.querySelector('div')
console.log(div.classList)
div.classList.add('box1')
console.log(div.classList)  // classList.remove(name)