const d=display=document.getElementById("display");
const err=document.getElementById("error");
const historyEl=document.getElementById("history");

let history=JSON.parse(localStorage.getItem("calcHistory"))||[];

function append(v){
err.innerText="";
d.value+=v;
}

function clearDisplay(){
d.value="";
}

function deleteLast(){
d.value=d.value.slice(0,-1);
}

function calculate(){

try{

if(/(\+\+|--|\/\*|\.\.)/.test(d.value))
throw Error();

let result=Function("return "+d.value)();

if(!isFinite(result))throw Error();

saveHistory(d.value+" = "+result);

d.value=result;

}catch{
err.innerText="Invalid Expression";
}

}

function sqrt(){
if(d.value)d.value=Math.sqrt(Number(d.value));
}

function square(){
if(d.value)d.value=Number(d.value)**2;
}

function copyResult(){
navigator.clipboard.writeText(d.value);
}

function saveHistory(item){

history.unshift(item);

history=history.slice(0,7);

localStorage.setItem("calcHistory",JSON.stringify(history));

render();

}

function render(){

historyEl.innerHTML="";

history.forEach(x=>{

let li=document.createElement("li");

li.innerText=x;

li.onclick=()=>{

d.value=x.split("=")[0].trim();

};

historyEl.append(li);

});

}

document.addEventListener("keydown",e=>{

if("0123456789+-*/.%".includes(e.key))
append(e.key);

if(e.key==="Enter")
calculate();

if(e.key==="Backspace")
deleteLast();

});

theme.onclick=()=>{
document.body.classList.toggle("light");
}

render();