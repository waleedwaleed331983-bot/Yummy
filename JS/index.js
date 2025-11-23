let nam = document.querySelector("#name")
let email = document.querySelector("#email")
let phone = document.querySelector("#phone")
let age = document.querySelector("#age")
let password = document.querySelector("#password")
let repassword = document.querySelector("#repassword")

// let regex = {
//     nam: {
//         value: /^[A-Za-z %]{5,}$/,
//         isValid: false
//     },
//     email: {
//         value: /^[a-z]{6,}[0-9]{0,}.@gmail.com$/,
//         isValid: false
//     },
//     phone: {
//         value: /^.[0-1][0-9]{9}$/,
//         isValid: false
//     },
//     age: {
//         value: /^[0-9]{1,2}$/,
//         isValid: false
//     },
//     password: {
//         value: /^[A-Z a-z 0-9]{5,15}$/,
//         isValid: false
//     },
//     repassword: {
//         value: /^[A-Z a-z 0-9]{5,15}$/,
//         isValid: false
//     }

// }
// nam.addEventListener("input", function () {
//     ValidateInputs(this)
// })
// email.addEventListener("input", function () {
//     ValidateInputs(this)
// })
// phone.addEventListener("input", function () {
//     ValidateInputs(this)
// })
// age.addEventListener("input", function () {
//     ValidateInputs(this)
// })
// password.addEventListener("input", function () {
//     ValidateInputs(this)
// })
// repassword.addEventListener("input", function () {
//     ValidateInputs(this)
// })


let meals = []
omar = []

let nameInput = document.querySelector("#input n")

let lInput = document.querySelector("#input l")

async function getMeal() {
    let res = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=")
    meals = await res.json()
    console.log(meals);
    displayMeal(meals.meals)
}

getMeal()

function displayMeal(meals) {
    let cartona = ""


    for (let i = 0; i < meals.length; i++) {
        cartona += `
    
            <div class="col-md-3 gy-4">
                <div class="img_holder">
                    <img src="${meals[i].strMealThumb}" class="w-100 d-block" alt="">
                <div class="layer text-black">
                     <h3>${meals[i].strMeal}</h3>
                 </div>
                </div>
            </div>
    `
    }
    document.querySelector("#demo").innerHTML = cartona
}
// async function getCategories() {
//     let res = await fetch("https://www.themealdb.com/api/json/v1/1/categories.php")
//     let categoryMeals = await res.json()
//     console.log(categoryMeals);
//     displayCategories(categoryMeals)
// }


// getCategories()
// function displayCategories(categoryMeals) {
//     let cartona = ""
//     for (let i = 0; i < categoryMeals.length; i++) {
//         cartona += `

//             <div class="col-md-3">
//                 <div class="img_holder w-100">
//                     <img src="${categoryMeals.categories.strCategoryThumb}" class="w-100 d-block" alt="">
//                     <div class="layer">
//                         <h3>${categoryMeals.categories.strCategory}</h3>
//                         <p>${categoryMeals.categories.strCategoryDescription}</p>
//                     </div>
//                 </div>
//             </div>

//         `
//     }
//     document.querySelector("#test").innerHTML = cartona
// }




