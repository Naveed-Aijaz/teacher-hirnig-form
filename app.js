function calculate_criteria() {


    let username = document.getElementById("username").value
    let age = document.getElementById("age").value
    let experience = document.getElementById("experience").value
    let percentage = document.getElementById("percentage").value

    let result = ""


    if (age < 20 || experience < 2 || percentage < 80) {
        result = "Sorry " + username + "! You are not eligible for this Job"
    } else {
        result = "Congrats " + username + " ! You are eligible for this Job " + " please Visit our School For interview"
    }




    document.getElementById("output").innerText = result



}




