let password = document.getElementById("password");
let btn = document.getElementById("btn")
let copybtn = document.getElementById("copybtn")

let chars = "qwertyuioplkjhgfdsazxcvbnmQWERTYUIOPLKJHGFDSAZXCVBNM1234567890"

btn.addEventListener("click", ()=>{
  let result = "";
  for(let i= 0; i<10;i++){
    let randomIndex=Math.floor(
      Math.random()*chars.length
    );
    result+= chars[randomIndex]
  }
  password.value=result;
})

copybtn.addEventListener("click", ()=>{
  navigator.clipboard.writeText(password.value);
})