const characters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "~", "`", "!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "_", "-", "+", "=", "{", "[", "}", "]", ",", "|", ":", ";", "<", ">", ".", "?",
    "/"];

let generateBtn = document.getElementById('generate-btn');
let passwordOne = document.getElementById('passwordOne');
let passwordTwo = document.getElementById('passwordTwo');


let password = characters[generateRandomPassword]

console.log(password)

function generate() {

    for (let i = 0; i < 20; i++) {
        let generateRandomPasswordOne = Math.floor(Math.random() * characters.length)
        let generateRandomPasswordTwo = Math.floor(Math.random() * characters.length)
        passwordOne.textContent += characters[generateRandomPasswordOne]
        passwordTwo.textContent += characters[generateRandomPasswordTwo]
       
    }
}


function copy(){
    navigator.clipboard.writeText(passwordOne.textContent);

}a