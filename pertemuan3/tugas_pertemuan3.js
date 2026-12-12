let value = 25;
let text = "";
 for (let i = 1;i <= value;i++){
    if (i % 2 == 0){
        continue;
    }
    text += `${i} `;
 }
 console.log(text.trim())

// TUGAS 2
function showName(name) {
  console.log(`Selamat pagi! Perkenalkan nama saya adalah ${name}.`);
}

function identifier(name, callback) {
  callback(name);
}

identifier("Muhammad Fakhri Al Ghozali", showName);