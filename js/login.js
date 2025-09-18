let Username = document.querySelector("#Username")
let password = document.querySelector("#password")
let loginBtn = document.querySelector("#sign_in")

let getFirstname = localStorage.getItem("firstname")
let getPassword = localStorage.getItem("password")

loginBtn.addEventListener ("click" , function(e){
    e.preventDefault()
    if (firstname.value==="" || password.value===""){
        alert("please fill data ")
    } else {
        if ( getFirstname && getFirstname.trim() === firstname.value && getPassword && getPassword.trim() 
        === password.value   ){
       
            setTimeout ( () => {
                window.location = "index.html"
            } , 1500)
        } else {
            alert("firstname or password is wrong ")
        }
    }
})



