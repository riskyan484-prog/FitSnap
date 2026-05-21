function simpanNilai(event){

event.preventDefault()

let user = JSON.parse(localStorage.getItem("userLogin"))
let uts = parseInt(document.getElementById("uts").value)
let uas = parseInt(document.getElementById("uas").value)

// menghitung nilai akhir
let nilaiAkhir = (uts*0.6) + (uas*0.4)

// menentukan grade
let grade = ""

if(nilaiAkhir >= 90){
    grade = "A"
}else if(nilaiAkhir >= 80){
    grade = "B"
}else{
    grade = "C"
}

// mengambil data nilai lama
let data = JSON.parse(localStorage.getItem("nilai")) || []

// menambahkan data nilai baru
data.push({
email : user.email,
uts : uts,
uas : uas,
akhir : nilaiAkhir,
grade : grade
})

localStorage.setItem("nilai", JSON.stringify(data))

alert("Nilai berhasil disimpan")

window.location.href="hasilNilai.html"

}