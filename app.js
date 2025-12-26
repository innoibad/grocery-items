let addBtn = document.querySelector('#addBtn')
let input = document.querySelector('#input')
let ul = document.querySelector('#items')
let groceryData = JSON.parse(localStorage.getItem("groceryData")) || []


loadItem()

addBtn.addEventListener('click', function(){

    if(input.value.trim() === "") return 

    groceryData.push(input.value)
    localStorage.setItem("groceryData", JSON.stringify(groceryData))

    loadItem()
    input.value = ""
})

function loadItem(){
    ul.innerHTML = ''

    groceryData.forEach(function(value, index) {

        const li = document.createElement('li')
        li.innerHTML = `
          <p>${value}</p>
          <div class="icon">
            <span class="edit">📝</span>
            <span class="delete" onclick="deletHandler(${index})">🗑️</span>
          </div>
        `
        ul.appendChild(li)

    })
}

function deletHandler(click){
  localStorage.removeItem(click)

}
