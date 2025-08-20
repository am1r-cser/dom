const color1 = document.querySelector('.colorone')
const color2 = document.querySelector('.colortwo')
const color3 = document.querySelector('.colorthree')
const color4 = document.querySelector('.colorfour')
const color5 = document.querySelector('.colorfive')
const cl1 = document.querySelector('.cl1')
const cl2 = document.querySelector('.cl2')
const cl3 = document.querySelector('.cl3')
const cl4 = document.querySelector('.cl4')
const cl5 = document.querySelector('.cl5')
const body = document.querySelector('body')
const item = document.querySelector('.item')
const item1 = document.querySelector('.itemm')
const item2 = document.querySelector('.itemmm')

color1.addEventListener('click', () => {
    body.style.background = 'red'
})
color2.addEventListener('click', () => {
    body.style.background = 'green'
})
color3.addEventListener('click', () => {
    body.style.background = 'blue'
})
color4.addEventListener('click', () => {
    body.style.background = 'yellow'
})
color5.addEventListener('click', () => {
    body.style.background = 'white'
})



cl1.addEventListener('click', () => {
    item.style.background = 'red'
    item1.style.background = 'red'
    item2.style.background = 'red'
})
cl2.addEventListener('click', () => {
    item.style.background = 'green'
    item1.style.background = 'green'
    item2.style.background = 'green'
})
cl3.addEventListener('click', () => {
    item.style.background = 'blue'
    item1.style.background = 'blue'
    item2.style.background = 'blue'
})
cl4.addEventListener('click', () => {
    item.style.background = 'yellow'
    item1.style.background = 'yellow'
    item2.style.background = 'yellow'
})
cl5.addEventListener('click', () => {
    item.style.background = 'white'
    item1.style.background = 'white'
    item2.style.background = 'white'
})


