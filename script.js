let title = document.getElementById("title")
let price = document.getElementById("price")
let taxes = document.getElementById("taxes")
let ads = document.getElementById("ads")
let discount = document.getElementById("discount")
let total = document.getElementById("total")
let count = document.getElementById("count")
let category = document.getElementById("category")
let create = document.getElementById("create")

let mood = "create";
let tmp;
// console.log(title, price, taxes, ads, discount, total, count, category, create)

// get total
function getTotal(){
    if(price.value != ""){
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value
        total.innerHTML = result
        total.style.backgroundColor = "rgb(13, 133, 13)"
    } else{
        total.innerHTML = "";
        total.style.backgroundColor = " rgb(189, 22, 22)"
    }
}
// create product
let dataproduct;
if(localStorage.getItem("product") != null){
    dataproduct = JSON.parse(localStorage.getItem("product"))
} else{
    dataproduct = [];
}
create.onclick = function(){
    let newObj = {
        title: title.value.toLowerCase(),
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        discount: discount.value,
        total: total.innerHTML,
        count: count.value,
        category: category.value.toLowerCase(),
    }
    if(title.value != "" && price.value != "" && category.value != "" && count.value < 100){
        if(mood === "create"){
            // count
            if(newObj.count > 1){
                for(let i =0; i < newObj.count; i++){
                    dataproduct.push(newObj)
                } 
            } else{
                dataproduct.push(newObj)
            }
        } else{
            dataproduct[tmp] = newObj;
            mood = "create";
            count.style.display = "block";
            create.innerHTML = "Create"
        }
        clearData()
    }
    
    // save localstorage
    localStorage.setItem("product", JSON.stringify(dataproduct))
    console.log(dataproduct)
    getTotal()
    
    showData()
}
// clear inputs
function clearData(){
    title.value = "";
    price.value = "";
    taxes.value = "";
    ads.value = "";
    discount.value = "";
    total.innerHTML = "";
    count.value = "";
    category.value = "";
}
// read/ show
function showData(){
    getTotal()
    let table = "";
    for(let i=0; i < dataproduct.length; i++){
        table += `
        <tr>
            <td>${i +1}</td>
            <td>${dataproduct[i].title}</td>
            <td>${dataproduct[i].price}</td>
            <td>${dataproduct[i].taxes}</td>
            <td>${dataproduct[i].ads}</td>
            <td>${dataproduct[i].discount}</td>
            <td>${dataproduct[i].total}</td>
            <td>${dataproduct[i].category}</td>
            <td><button onclick="updateData(${i})">update</button></td>
            <td><button onclick="deleteData(${i})">delete</button></td>
        </tr>
        `
    }
    document.getElementById("tbody").innerHTML = table
    let deleteAll = document.getElementById("deleteAll")
    if(dataproduct.length > 0){
        deleteAll.innerHTML = `
        <button onclick="deleteAll()">Delete All(${dataproduct.length})</button>
        `
    } else{
        deleteAll.innerHTML = ""
    }
}
showData()
// delete
function deleteData(i){
    console.log(i)
    dataproduct.splice(i, 1)
    localStorage.product = JSON.stringify(dataproduct)
    showData()
}
function deleteAll(){
    localStorage.clear()
    dataproduct.splice(0)
    showData()
}
// update
function updateData(i){
    tmp = i;
    title.value = dataproduct[i].title;
    price.value = dataproduct[i].price;
    taxes.value = dataproduct[i].taxes;
    ads.value = dataproduct[i].ads;
    discount.value = dataproduct[i].discount;
    category.value = dataproduct[i].category;
    count.style.display = "none";
    create.innerHTML = "Update"
    getTotal()
    mood = "update"
    scroll({
        top:0,
        behavior: "smooth"
    })
}
// search
let searchMood = "title";
function getSearchMood(id){
    let search = document.getElementById("search")
    console.log(id)
    if(id === "search_title"){
        searchMood = "title";
        // search.placeholder = "Search By Title"
    } else{
        searchMood = "category";
        // search.placeholder = "Search By Category"
    }
    search.placeholder = "Search By " +searchMood
    console.log(searchMood)
    search.focus()
    search.value = ""
    showData()
}

function searchData(value){
    let table = "";
    console.log(value)
    for(let i=0; i< dataproduct.length; i++){
        if(searchMood === "title"){
            if(dataproduct[i].title.includes(value.toLowerCase())){
            table += `
            <tr>
                <td>${i +1}</td>
                <td>${dataproduct[i].title}</td>
                <td>${dataproduct[i].price}</td>
                <td>${dataproduct[i].taxes}</td>
                <td>${dataproduct[i].ads}</td>
                <td>${dataproduct[i].discount}</td>
                <td>${dataproduct[i].total}</td>
                <td>${dataproduct[i].category}</td>
                <td><button onclick="updateData(${i})">update</button></td>
                <td><button onclick="deleteData(${i})">delete</button></td>
            </tr>
            `
        }
        } else{
            if(dataproduct[i].category.includes(value.toLowerCase())){
            table += `
            <tr>
                <td>${i +1}</td>
                <td>${dataproduct[i].title}</td>
                <td>${dataproduct[i].price}</td>
                <td>${dataproduct[i].taxes}</td>
                <td>${dataproduct[i].ads}</td>
                <td>${dataproduct[i].discount}</td>
                <td>${dataproduct[i].total}</td>
                <td>${dataproduct[i].category}</td>
                <td><button onclick="updateData(${i})">update</button></td>
                <td><button onclick="deleteData(${i})">delete</button></td>
            </tr>
            `
            }
        }
    }
    document.getElementById("tbody").innerHTML = table;
}
// clean data