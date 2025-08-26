let count =0;
document.getElementById("button1").addEventListener("click" , function(){
count ++;
document.getElementById("result").textContent = "低評価" + count;    
});
document.getElementById("button2").addEventListener("click" , function(){
count +=10;
document.getElementById("result").textContent = "低評価" + count;    
});
document.getElementById("button3").addEventListener("click" , function(){
count +=100;
document.getElementById("result").textContent = "低評価" + count;    
});
document.getElementById("button4").addEventListener("click" , function(){
count +=1000;
document.getElementById("result").textContent = "低評価" + count;    
});
document.getElementById("reset").addEventListener("click" , function(){
count = 0;
document.getElementById("result").textContent = "低評価" + count;    
});