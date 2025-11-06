async function getAPI() {
    var fetchAPI = await fetch("https://data-api.coindesk.com/spot/v1/latest/tick?market=coinbase&instruments=BTC-EUR");
    var content = await fetchAPI.json();
    if (localStorage.getItem("btc_price")) {
        const dot = document.querySelector("footer > div > span")
        if (content["Data"]["BTC-EUR"]["PRICE"] > localStorage.getItem("btc_price")) {
            dot.style.backgroundColor = "green"
        } else if (content["Data"]["BTC-EUR"]["PRICE"] < localStorage.getItem("btc_price")) {
            dot.style.backgroundColor = "red"
        } else if (content["Data"]["BTC-EUR"]["PRICE"] == localStorage.getItem("btc_price")) {
            dot.style.backgroundColor = "orange"
        }
    } else {
        localStorage.setItem("btc_price", content["Data"]["BTC-EUR"]["PRICE"])
    }
};

getAPI();