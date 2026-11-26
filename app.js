// змінна ходу гравця
let step = "circle"
let spanWho = document.querySelector("#spanWho")
let winner = ""

// Функція для визначення ходу гравців
function who() {
    if(step == "circle"){
        step = "krest"
        spanWho.innerHTML = "Хрестики"
    }else{
        step = "circle"
        spanWho.innerHTML = "Нулики"
    }
}
who()

// Отримуємо всі клітинки
let blockItem = document.querySelectorAll(".blockItem")
let counter = 0  // лічильник
for(let i=0; i<blockItem.length; i++){
    blockItem[i].onclick = function(){
            if(!blockItem[i].classList.contains('circle') && !blockItem[i]. classList.contains('krest')){
                blockItem[i].classList.add(step)
            }
           

            
if(step == "krest"){
    blockItem[i].innerHTML = "x"
     
}
if(step == "circle"){
    blockItem[i].innerHTML = "0"
    

}
 who() //викликаємо  
            counter++
            circleWin()
            krestWin()
            noWin()
    }
}
let wins = [
    [0,1,2],
 [3,4,5],
 [6,7,8],

 [0,4,8],
 [2,4,6],
 [0,3,6],
 [1,4,7],
 [2,5,8]
]

function circleWin(){
    for(let i = 0; i<wins.length; i++){
        // console.log( blockItem[wins[i][0]]) 
        if(
            blockItem[wins[i][0]].classList.contains("circle") &&
            blockItem[wins[i][1]].classList.contains("circle") &&
            blockItem[wins[i][2]].classList.contains("circle") 

        ){
  blockItem[wins[i][0]].classList.add("winColor") 
  blockItem[wins[i][1]].classList.add("winColor") 
  blockItem[wins[i][2]].classList.add("winColor") 
  winner = "Нулики"
   endGame(winner)
  return 1 
        }
    }
}
function krestWin(){
    for(let i = 0; i<wins.length; i++){
        // console.log( blockItem[wins[i][0]]) 
        if(
            blockItem[wins[i][0]].classList.contains("krest") &&
            blockItem[wins[i][1]].classList.contains("krest") &&
            blockItem[wins[i][2]].classList.contains("krest") 

        ){
  blockItem[wins[i][0]].classList.add("winColor") 
  blockItem[wins[i][1]].classList.add("winColor") 
  blockItem[wins[i][2]].classList.add("winColor") 
  winner = "Хрестики"
  endGame(winner)
  return 1 
        }
    }
}
//  функція нічиї 
function noWin(){
    if(!krestWin() && !circleWin() && counter >=9){
        winner = "Нічия" 
        endGame(winner)
    }
}
//  Функція закінчення гри
let blockWinner = document.querySelector("#blockWinner")
let spanWinner = document.querySelector("#spanWinner")
let btnNewGame = document.querySelector("#btnNewGame")
//  для блокування ігрового поля
let blockArea = document.querySelector("#blockArea")
function endGame(winner){
blockArea.style.pointerEvents = "none" //блокуємо мишку
blockWinner.style.display = "flex" // поява блока при кінці гри
spanWinner.innerHTML = winner

btnNewGame.onclick = ()=>{
    document.location.reload()
}
}
