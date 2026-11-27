const email = "keza.divine@sos.rw";

// includes()
console.log(email.includes("@"));

// indexOf()
console.log(email.indexOf("@"));

// startsWith()
console.log(email.startsWith("keza"));

// endsWith()
console.log(email.endsWith(".rw"));

// Get username before @
const username = email.slice(0, email.indexOf("@"));
console.log(username);