function login(event){

event.preventDefault()

let username = document.getElementById("username").value.trim()
let password = document.getElementById("password").value.trim()

// validasi kosong
if(!username || !password){
    alert("Username and Password must be filled in")
    return
}

// ambil akun
let akun = JSON.parse(localStorage.getItem("akun")) || []

// cari user
let user = akun.find(u =>
    u.username === username && u.password === password
)

if(!user){
    alert("Incorrect username or Password")
    return
}

// simpan session login
localStorage.setItem("userLogin", JSON.stringify(user))

alert("Login successful")

//pindahin ke halaman dashboard user
window.location.href = "user.html"
}