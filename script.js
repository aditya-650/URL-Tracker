// const inputEl = document.querySelector("#input-el")
// const saveBtn = document.querySelector("#save-btn")
// const deleteBtn = document.querySelector("#delete-btn")
// let inputs=[]
// const ulEl = document.querySelector("#ul-el")
// // const liEl = document.querySelector("#li-el")
// // console.log(ulEl)
// // listItems =""
// // localStorage.setItem("MyName" , "Aditya Chaudhary")
// // localStorage.getItem("MyName")
// let storage=""

// saveBtn.addEventListener("click", function(){
//     inputs.push(inputEl.value)
//     inputEl.value=""
//     storage=localStorage.setItem("inputs" , JSON.stringify(inputs))
//     render()
//     // inputs.pop()
// })

// // deleteBtn.addEventListener("click", function(){
// //     inputs.pop()
// //     ulEl.lastElementChild.remove()
// //     inputEl.value=""

// // })
// function render(){
//     // for(let i =0;i<inputs.length;i++){
//     //     listItems+= "<li>"+inputs[inputs.length-1]+"</li>"
//     // }
//     // let l = document.createElement("li")
//     // l.innerHTML = ` ${inputs[inputs.length-1]} ` 
//     // ulEl.appendChild(l)
//     ulEl.innerHTML += storage
// }
// console.log(localStorage.getItem("inputs"))

// // const tpEl = document.querySelector("#tp-el")
// // tpEl.innerHTML = `
// //     <button id="buy-btn">BUY</button>
// //     <h3 id="res-el"></h3>
// // `
// // const buyBtn = document.querySelector("#buy-btn")
// // const resEl = document.querySelector("#res-el")
// // buyBtn.addEventListener("click" , function(){
// //     resEl.textContent = "Thank you for buying"
// // })
const inputEl = document.querySelector("#input-el")
const saveBtn = document.querySelector("#save-btn")
const ulEl = document.querySelector("#ul-el")
const deleteBtn = document.querySelector("#delete-btn")

let inputs = JSON.parse(localStorage.getItem("inputs")) || []

saveBtn.addEventListener("click", function() {
    inputs.push(inputEl.value)

    localStorage.setItem("inputs", JSON.stringify(inputs))

    inputEl.value = ""

    render()
})
deleteBtn.addEventListener("click" , function(){
    inputs.pop()
    localStorage.setItem("inputs", JSON.stringify(inputs))

    render()
})


function render() {
    ulEl.innerHTML = ""

    for (let i = 0; i < inputs.length; i++) {
        ulEl.innerHTML += `<li>${inputs[i]}</li>`
    }
}

render()
