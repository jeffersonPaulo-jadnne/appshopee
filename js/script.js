
// Lista de produtos
const products = [
    {name:"Conjunto de potes", url:"https://s.shopee.com.br/10tiUSCSIn"},
    {name:"Fones de ouvido", url:"https://s.shopee.com.br/3AyDz1YfOi"},
    {name:"Aspirador portátil", url:"https://s.shopee.com.br/9pV85N2nfM"},
    {name:"Oranizador de maquiagem", url:"https://s.shopee.com.br/9UsI4p4U6d"},
    {name:"Kit de espelhos adesivos", url:"https://s.shopee.com.br/8fJBCYjWTA"},
    {name:"Conj.Marmitas com travas", url:"https://s.shopee.com.br/qaIOh34r4"},
    {name:"Caixinha JBL GO 3", url:"https://s.shopee.com.br/9fBhjR70T5"},
    {name:"Mini liquidificador", url:"https://s.shopee.com.br/8zw15Sc0f1"},
    {name:"Kit 3 Legging ", url:"https://s.shopee.com.br/5L2j7o4Bll"},,
    {name:"Vasinhos decorativos", url:"https://s.shopee.com.br/40XLeBna6W"},
   {name:"Organizador de geladeira", url:"https://s.shopee.com.br/4LAAZcmNFD"},
    {name:"T800 Ultra Smart Watch", url:"https://s.shopee.com.br/1qSqPYFRfv"},
    {name:"Panela eletrica", url:"https://s.shopee.com.br/50PsLPSyQH"},
    {name:"Kit 3 body", url:"https://s.shopee.com.br/803UJ8N8EK"},
    {name:"Luminaria Lua cheia 3D", url:"https://s.shopee.com.br/2LP7fJJwA1"},
    {name:"Garrafa tranparente formato caixa", url:"https://s.shopee.com.br/5AjHZHJyIk"},
    {name:"Tripé de mesa para celular", url:"https://s.shopee.com.br/1qSqQGS7rq"},
    {name:"Espremedor frutas", url:"https://s.shopee.com.br/9UsHidEkdP"},
    {name:"Kit 3 vestidos midi", url:"https://s.shopee.com.br/8pcbIsrxiC"},
    {name:"Calendario de mesa", url:"https://s.shopee.com.br/4fn2RqeC1K"},
     {name:"Quadro decorativo Flores", url:"https://s.shopee.com.br/4fn0zIotmd"},
    {name:"Pistola de massagem", url:"https://s.shopee.com.br/9AFRC8SQ14"},
    {name:"Mini triturador processador", url:"https://s.shopee.com.br/qaJOwJLLW"},
    {name:"Sandália nuvem", url:"https://s.shopee.com.br/803UJewG6P"},
    {name:"Trio mesinha retrô", url:"https://s.shopee.com.br/803UQIflaG"},
    {name:"Jogo de talheres dourados", url:"https://s.shopee.com.br/2qLMoQS6Io"},
    {name:"Mini maquina de lavar dobrável", url:"https://s.shopee.com.br/2B5gpW6dvo"},
    {name:"Robo de limpeza 3 em 1", url:"https://s.shopee.com.br/qaJPEq0sk"},
    {name:"Bolsa shopbag bordado", url:"https://s.shopee.com.br/2LP7ZVkuTB"},
    {name:"Placas ripadas", url:"https://s.shopee.com.br/2LP7gUq2s0"},
    {name:"Travessa saladeira", url:"https://s.shopee.com.br/5VM7zb2HYo"},
    {name:"Ring ligth 8pol", url:"https://s.shopee.com.br/qaJFKMVjq"},
    {name:"Mini ferro a vapor", url:"https://s.shopee.com.br/50PsNW7CKm"},
    {name:"Escova secadora e alisadora", url:"https://s.shopee.com.br/AKRP6pvxO0https://link-produto-9.com"},
    {name:"Kit cabeceira de cama", url:"https://s.shopee.com.br/60IQ3acLJ1"},
    {name:"Garrafa Termica", url:"https://s.shopee.com.br/3AyDDUxWBq"},
    {name:"Lustre Luxo Nórdico", url:"https://s.shopee.com.br/2B5gq4exiM"},
    {name:"Cozedor de ovos a vapor", url:"https://s.shopee.com.br/10tjcRoPds"},
    {name:"Kit secador e prancha Philco", url:"https://s.shopee.com.br/4AqlljIWMf"},
    {name:"Projetor 4K portatil", url:"https://s.shopee.com.br/6AbqGOXz8c"},
    {name:"Copo termico", url:"https://s.shopee.com.br/6AbonMHDCj"},
    {name:"Bicicleta ergométrica ", url:"https://s.shopee.com.br/30enqIXxkU"},
    {name:"Ar condicionado portátil", url:"https://s.shopee.com.br/6prWZmqnS4"},
    {name:"Kit Lisoterapia", url:"https://s.shopee.com.br/7KnnY80itX"},
    {name:"Mini projetor astronauta", url:"https://s.shopee.com.br/AKRPEVFc0E"},
    {name:"Kit Forminhas de bolo", url:"https://s.shopee.com.br/8pcZyXhqY8"},
    {name:"Modelador de cachos", url:"https://s.shopee.com.br/1qSqRvzesN"},
    {name:"Batedeira Planetária", url:"https://s.shopee.com.br/7fQdZRXC3s"},
    {name:"Kit poligel", url:"https://s.shopee.com.br/6fY6oQpFRi"},
    {name:"Mini Game Nitendo 400", url:"https://s.shopee.com.br/qaJvIaW1C"},
];


// Gerar grid automaticamente
const grid = document.getElementById("product-grid");
products.forEach(p=>{
    const a = document.createElement("a");
    a.href = p.url;
    a.target="_blank";
    a.textContent = p.name;
    grid.appendChild(a);
});


// Timer regressivo de 5 minutos
let timeLeft = 5*60;
const timerEl = document.getElementById("timer");
function updateTimer(){
    const minutes = Math.floor(timeLeft/60).toString().padStart(2,'0');
    const seconds = (timeLeft%60).toString().padStart(2,'0');
    timerEl.textContent = `Promoção termina em: ${minutes}:${seconds}`;
    if(timeLeft>0){ timeLeft--; setTimeout(updateTimer,1000); }
    else{ timerEl.textContent="Promoção encerrada!"; }
}
updateTimer();
function updateTimer(){
    const minutes = Math.floor(timeLeft/60).toString().padStart(2,'0');
    const seconds = (timeLeft%60).toString().padStart(2,'0');
    timerEl.textContent = `Promoção termina em: ${minutes}:${seconds}`;

    // Ativar piscar nos últimos 60 segundos
    if(timeLeft <= 60){
        timerEl.classList.add("blink");
    }

    if(timeLeft>0){ 
        timeLeft--; 
        setTimeout(updateTimer,1000); 
    } else { 
        timerEl.textContent="Promoção encerrada!"; 
        timerEl.classList.remove("blink"); 
    }
}

com