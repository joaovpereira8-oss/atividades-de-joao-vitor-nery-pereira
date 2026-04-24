function mostrar(id){
    document.querySelectorAll('.secao').forEach(s => s.style.display='none');
    document.getElementById(id).style.display='block';
}

// calculadora
function calc(op){
    let a=+n1.value, b=+n2.value;
    if(op==='+') rCalc.innerText=a+b;
    if(op==='-') rCalc.innerText=a-b;
    if(op==='*') rCalc.innerText=a*b;
    if(op==='/') rCalc.innerText=b? a/b:'Erro';
}

// par
function verPar(){
    rPar.innerText = numPar.value % 2 == 0 ? "Par":"Ímpar";
}

// moeda
function conv(){
    rConv.innerText = (real.value/cot.value).toFixed(2);
}

// senha
function verSenha(){
    let s=senhaTxt.value.length;
    rSenha.innerText = s<6?"Fraca":s<10?"Média":"Forte";
}

// texto
function analisar(){
    let t=txt.value;
    let palavras=t.trim().split(/\s+/).length;
    let maius=(t.match(/[A-Z]/g)||[]).length;
    rTxt.innerText=`Carac:${t.length} Palavras:${palavras} Maiúsc:${maius}`;
}

// contador
let inter;
function iniciarCont(){
    let n=+contNum.value;
    clearInterval(inter);
    inter=setInterval(()=>{
        rCont.innerText=n--;
        if(n<0) clearInterval(inter);
    },1000);
}

// jogo
let secreto=Math.floor(Math.random()*100)+1;
function jogar(){
    let p=+palpite.value;
    rJogo.innerText = p==secreto?"Acertou":p<secreto?"Maior":"Menor";
}

// cadastro
function cad(){
    rCad.innerText=`${nome.value}, ${idade.value}, ${email.value}`;
}

// desconto
function desc(){
    let v=+valor.value;
    let d=v<=100?0:v<=500?0.1:0.2;
    rDesc.innerText = v-(v*d);
}

// cronometro
let s=0, i;
function start(){
    if(i) return;
    i=setInterval(()=>{
        s++;
        tempo.innerText=new Date(s*1000).toISOString().substr(11,8);
    },1000);
}
function stop(){ clearInterval(i); i=null; }
function reset(){ stop(); s=0; tempo.innerText="00:00:00"; }