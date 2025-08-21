const API_KEY = "1f31f6d615bd742eae5a03fd";
const dropdowns = document.querySelectorAll(".dropdown select");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const swapBtn = document.getElementById("swap");
const form = document.getElementById("converter-form");
const msg = document.querySelector(".msg");
const updateTime = document.querySelector(".update-time");



for (let select of dropdowns) {
    for (let curr in countryList) {
        let option = document.createElement("option");
        option.value = curr; option.innerText = curr;
        if (select.name === "from" && curr === "USD") option.selected = true;
        if (select.name === "to" && curr === "INR") option.selected = true;
        select.append(option);
    }
    select.addEventListener("change", (e) => {
        let img = e.target.parentElement.querySelector("img");
        img.src = `https://flagsapi.com/${countryList[e.target.value]}/flat/64.png`;
    });
}

swapBtn.addEventListener("click", () => {
    [fromCurr.value, toCurr.value] = [toCurr.value, fromCurr.value];
    fromCurr.dispatchEvent(new Event('change'));
    toCurr.dispatchEvent(new Event('change'));
});

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    let amount = parseFloat(document.querySelector(".amount input").value) || 1;
    document.querySelector(".amount input").value = amount;

    try {
        let response = await fetch(`https://v6.exchangerate-api.com/v6/${API_KEY}/latest/${fromCurr.value}`);
        let data = await response.json();
        if (data.conversion_rates && data.conversion_rates[toCurr.value]) {
            let rate = data.conversion_rates[toCurr.value];
            let converted = (amount * rate).toFixed(2);
            msg.innerText = `${amount} ${fromCurr.value} = ${converted} ${toCurr.value} (Rate: ${rate.toFixed(4)})`;
            updateTime.innerText = `Last updated: ${new Date(data.time_last_update_utc).toLocaleString()}`;
        } else {
            msg.innerText = "Conversion failed";
        }
    } catch (err) {
        msg.innerText = "Error fetching conversion";
        console.error(err);
    }
});
