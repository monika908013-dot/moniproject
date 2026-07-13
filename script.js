// Login Validation
function validateLogin() {

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(email === "" || password === "") {
        alert("Please fill all fields");
        return false;
    }

    alert("Login Successful");
    return true;
}

// Register Validation
function validateRegister() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if(name === "" || email === "" || password === "" || confirmPassword === "") {
        alert("Please fill all fields");
        return false;
    }

    if(password !== confirmPassword) {
        alert("Passwords do not match");
        return false;
    }

    alert("Registration Successful");
    return true;
}
function searchBooks() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let rows = document.querySelectorAll("table tr");

    for(let i = 1; i < rows.length; i++) {
        let text = rows[i].innerText.toLowerCase();

        if(text.includes(input)) {
            rows[i].style.display = "";
        } else {
            rows[i].style.display = "none";
        }
    }
}
function editBook(btn) {
    alert("Edit Feature Coming Soon");
}
function deleteBook(btn) {
    btn.parentElement.parentElement.remove();
}
function editBook(btn) {
    let row = btn.parentElement.parentElement;

    let bookName = row.cells[1].innerText;

    let newBookName = prompt("Edit Book Name:", bookName);

    if(newBookName !== null) {
        row.cells[1].innerText = newBookName;
    }
}
function borrowBook() {

    let student = document.getElementById("student").value;
    let book = document.getElementById("book").value;
    let date = document.getElementById("borrowDate").value;

    if(student === "" || book === "" || date === "") {
        alert("Please fill all fields");
        return;
    }

    alert("Book Borrowed Successfully!");
}
function returnBook() {

    let student = document.getElementById("student").value;
    let book = document.getElementById("book").value;
    let date = document.getElementById("returnDate").value;

    if(student === "" || book === "" || date === "") {
        alert("Please fill all fields");
        return;
    }

    alert("Book Returned Successfully!");
}
document.addEventListener("DOMContentLoaded", function() {

    let totalBooks = 12;
    let borrowedBooks = 3;
    let availableBooks = totalBooks - borrowedBooks;

    document.getElementById("totalBooks").innerText = totalBooks;
    document.getElementById("availableBooks").innerText = availableBooks;
    document.getElementById("borrowedBooks").innerText = borrowedBooks;

});