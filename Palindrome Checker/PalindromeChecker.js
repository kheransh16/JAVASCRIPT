function checkPalindrome() {
    let text = document.getElementById("textInput").value;

    if (text.trim() === "") {
        document.getElementById("result").innerHTML = "Please enter something!";
        return;
    }

    let cleaned = text.toLowerCase().replace(/[^a-z0-9]/g, "");
    let reversed = cleaned.split("").reverse().join("");

    if (cleaned === reversed) {
        document.getElementById("result").innerHTML = `"${text}" is a Palindrome `;
        document.getElementById("result").style.color = "#4caf50";
    } else {
        document.getElementById("result").innerHTML = `"${text}" is NOT a Palindrome `;
        document.getElementById("result").style.color = "#ff4444";
    }
}
