const phone = "0788123456";

// 1. Print phone number with spaces
const formatted = phone.slice(0, 4) + " " +
                  phone.slice(4, 7) + " " +
                  phone.slice(7, 10);

console.log(formatted);

// 2. Hide middle digits for privacy
const hidden = phone.slice(0, 3) + "****" +
               phone.slice(7, 10);

console.log(hidden);