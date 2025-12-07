import {getStockData} from './getStockAPI.js';
console.log(getStockData());

setInterval(function() {
  const stockData = getStockData();
  renderStockTicker(stockData);
},3000);

let prevPrice = null;

function renderStockTicker(stockData){
   const stockDisplayName = document.getElementById('name');
   const stockDisplaySymbol = document.getElementById('symbol');
    const stockDisplayPrice = document.getElementById('price');
     const stockDisplayPriceIcon = document.getElementById('price'); 
   const stockDisplayTime = document.getElementById('time');


   const {name, sym, price,time} = stockData;

  const priceDirectionIcon = price > prevPrice ? '↑' : price < prevPrice ? '↓' : '→';
  prevPrice = price;
  stockDisplayName.innerText = `Name: ${name}`;
  stockDisplaySymbol.innerText = `Symbol: ${sym}`;
  stockDisplayPrice.innerText = `Price: $${price} ${priceDirectionIcon}`;
    stockDisplayTime.innerText = `Time: ${time}`;
}