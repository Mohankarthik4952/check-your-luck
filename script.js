const selectbtn=document.getElementById("select");
const getname=document.getElementById("name")
let name=prompt("Enter your name")
if(name){
    getname.textContent=`Hello ${name}, Check your luck`
    const result=document.getElementById("result");
    const sheetcontainer=document.getElementById("sheetcontainer")
    const gifts=['₹100 cash','Toys','chocolate box','₹300 cash',
    'smartphone pouch','NotePad','Geometry box','₹25 cash',
    'get another chance','watch','small teddy','Earphones',
    'Movie ticket','pencils','perfume','specticals',
    '₹250 cash','mini carrom board','gym vocher free',
    'clock','danger light','₹300 cash','school bag',
    'wireless mouse','bucket','notebook set','laptop stand',
    '₹150 cash','keychain','water bottle','charger','adapter',
    'keyboard','cooking set','game vocher','₹450 cash',
    'pillow','car repair kit','mini backpack','luaggue bag',
    'selfie stick','toy robo','one-time full tank','₹90 cash',
    'badminton racquet','pens','photo frame','wallet',
    'gift hamper','clothes'];
    select.addEventListener("click", function(){
    let randomnum=Math.random()*50;
    let getnumber=Math.floor(randomnum)+1;
    const prices=gifts[getnumber-1];
    result.textContent=`You number is ${getnumber}, and you won ${prices}.`
});
    gifts.forEach(function (value,i) {
    const boxElement=`<div class="box1">${i+1}. ${value}</div>`
    sheetcontainer.insertAdjacentHTML("beforeend",boxElement);
});
}
else{
    getname.textContent="Refresh it and enter your name";
}