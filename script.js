const capi="https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/";
const dropdown = document.querySelectorAll("select");
const btn = document.querySelector("button");
const fromCurr = document.querySelector("#from");
const toCurr = document.querySelector("#to");
const jsonn = ".json";
const disRate = document.querySelector(".rate");

for(let select of dropdown){
    for(code in countryList){
        let options = document.createElement("option");
        options.innerText = code;
        options.value = code;
        if(select.id=="from" && code==="USD"){
            options.selected = code;
        }else if(select.id=="to" && code==="NPR"){
            options.selected = code;
        }
        select.append(options);
    }
    select.addEventListener("change",(evt) => {
    updateFlag(evt.target);
});
}



const updateFlag = (element) => {
    let code = element.value;
    let counCode = countryList[code];
    let img = element.parentElement.querySelector("img");
    img.src = `https://flagsapi.com/${counCode}/flat/64.png`;
};

const updateRate = async () => {
    let amount = document.querySelector("input");
    let amtValue = amount.value
    if(amtValue == "" || amtValue<1){
        amtValue = 1;
    }
    let uURL = `${capi}`+`${fromCurr.value.toLowerCase()}`+`${jsonn}`;
    let promise = await fetch(uURL);
    let data = await promise.json();
    let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
    let amountFinal = rate * amtValue;
    disRate.innerText = `${fromCurr.value} ${amtValue} = ${toCurr.value} ${amountFinal}`;
};

btn.addEventListener("click", updateRate);

window.addEventListener("load",updateRate);



