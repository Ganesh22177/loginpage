document.getElementById("loginForm").addEventListener("submit", function(e){
    e.preventDefault(); // Prevent form from submitting

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    // Secret key for AES (keep this secret in real-world apps!)
    const secretKey = "mySecretKey12345";

    // Encrypt password
    const encryptedPassword = CryptoJS.AES.encrypt(password, secretKey).toString();

    // For demonstration: show encrypted password
    console.log("Encrypted Password:", encryptedPassword);

    // Example: send data to server (simulate)
    fakeServerLogin(username, encryptedPassword);
});

function fakeServerLogin(username, encryptedPassword){
    // This is just a demo. Normally, you'd send an AJAX/fetch request to your backend.
    console.log("Sending to server...");
    console.log("Username:", username);
    console.log("Encrypted Password:", encryptedPassword);

    // Decrypt on "server" (simulation)
    const secretKey = "mySecretKey12345";
    const bytes = CryptoJS.AES.decrypt(encryptedPassword, secretKey);
    const originalPassword = bytes.toString(CryptoJS.enc.Utf8);

    console.log("Decrypted Password on server:", originalPassword);

    // Show a message
    document.getElementById("message").innerText = "Login simulation complete! Check console.";
}
