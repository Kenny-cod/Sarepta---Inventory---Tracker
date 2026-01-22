const totalStock = document.getElementById("totalStock");
const totalRevenue = document.getElementById("totalRevenue");
const totalProfit = document.getElementById("totalProfit");
const productName = document.getElementById("productName");
const quantity = document.getElementById("quantity");
const costPrice = document.getElementById("costPrice");
const sellPrice = document.getElementById("sellPrice");
const addButton = document.getElementById("addProductBtn");
const productSold = document.getElementById("productSold");
const quantitySold = document.getElementById("quantitySold");
const saleButton = document.getElementById("sell");
const summedRevenue = document.getElementById("summaryRevenue");
const summedSalesProfit = document.getElementById("summaryProfit");
const BestSellingProduct = document.getElementById("bestSeller");
const profitableProduct = document.getElementById("topProfit");
const lowStockAlerts = document.getElementById("stockDashboard");
const display = document.getElementById("inventoryList");
const searchBar = document.getElementById("search");
const historyDisplay = document.getElementById("salesHistoryList");
const editSTock = document.getElementById("editStock");
const editPrice = document.getElementById("editPrice");
const editCost = document.getElementById("editCost");
const saveEditButton =document.getElementById("saveEdit");
const cancelEditButton = document.getElementById("cancelEdit");
const formSection = document.getElementById("editProduct");

let products = JSON.parse(localStorage.getItem("items"))||[];
let salesHistory = JSON.parse(localStorage.getItem("history"))||[];

//adding product logic
function addingProduct(){
    let product = productName.value;
    let sizeValue = quantity.value;
    let costValue = costPrice.value;
    let sellValue =  sellPrice.value;
    if(product === "" || sizeValue === ""  || costValue === ""  || sellValue === ""){
        return alert("Please Enter all information! ")
    }
    let size = Number(sizeValue);
    let cost = Number(costValue);
    let sell = Number(sellValue);


  let existingProduct = products.find(el => el.item === product)
  if(existingProduct){
    existingProduct.stock += size
  }else{
     let addedProduct = {item:product, stock:size,buy:cost,price:sell};
 products.push(addedProduct);
  }
  localStorage.setItem("items",JSON.stringify(products));
  displaying();
  dashboardAlert();
   productName.value = "";
   quantity.value = "";
   costPrice.value = "";
   sellPrice.value = "";

}
addButton.addEventListener("click",addingProduct);
//end


//selling Function logic
function selling(){
let itemSold = productSold.value;
let itemQuantity = Number(quantitySold.value);
let sale = products.find(el => el.item === itemSold);
if(sale){
    if(sale.stock >= itemQuantity){
 sale.stock -= itemQuantity
  stockAlert(sale);
    }else{
         return alert("Your out of stock")
    }
}else{
    return alert("product not found!")
}
displaying();
dashboardAlert();
productSold.value = "";
quantitySold.value = "";
localStorage.setItem("items",JSON.stringify(products));
sellingHistory(sale,itemQuantity);
}

saleButton.addEventListener("click",selling);


//end

//function sales History
 
function sellingHistory(product,quantitySold){
let revenue = product.price * quantitySold;
let stockWorth = product.buy * quantitySold;
let profit = revenue - stockWorth;
let timestamp = new Date().toLocaleString();

    let saleRecord = {
        product: product.item,
        quantity: quantitySold,
        sellPrice: product.price,
        costPrice: product.buy,
        revenue: revenue,
        profit: profit,
        timestamp: timestamp
    };
   salesHistory.push(saleRecord);
   
    let list = document.createElement("li");
    list.textContent = `Product:${saleRecord.product} || Quantity:${saleRecord.quantity} || Price:${saleRecord.sellPrice} || Cost:${saleRecord.costPrice} || Total Revenue:${saleRecord.revenue} || Total Profit:${saleRecord.profit} || Date:${saleRecord.timestamp}`;
    historyDisplay.appendChild(list);
    localStorage.setItem("history",JSON.stringify(salesHistory));
   totalSalesRevenue();
   profitTotal();
   bestProduct();
   mostProfitableProduct();
   stockTotal();
   
}

//end

//building alertDashbord
function dashboardAlert(){
    lowStockAlerts.innerHTML = "";
    products.forEach(el => {
    if(el.stock <= 5){
        let list = document.createElement("li");
        list.textContent = `${el.item} is low in stock ${el.stock}items left  ⚠ LOW STOCK`;
         lowStockAlerts.appendChild(list);
    }
   
    });
}
//end


//we want total sales revenue

function totalSalesRevenue(){
let totalRevenueSales = 0;
salesHistory.forEach(el => {
    totalRevenueSales += el.revenue
});
summedRevenue.innerHTML = totalRevenueSales;
totalRevenue.innerHTML = totalRevenueSales; 
}

//end

//total stock
function stockTotal(){
    let total = 0;
salesHistory.forEach(el => {
    total += el.quantity * el.costPrice;
});
totalStock.innerHTML = total;

}


//end

//we want Total profit
function profitTotal(){
    let profit = 0
    for(let sale of salesHistory){
        profit += sale.profit;
    }
    summedSalesProfit.innerHTML = profit;
    totalProfit.innerHTML = profit;
}

//end

//best selling product

function bestProduct(){
    let frequentProduct = {};
    for(let sale of salesHistory){
        if(frequentProduct[sale.product]){
frequentProduct[sale.product] += sale.quantity
        }else{
            frequentProduct[sale.product] = sale.quantity
        }
    }
    let max = 0;
    let prod = "";

    for(let frequency in frequentProduct){
        if(frequentProduct[frequency] > max){
            max = frequentProduct[frequency];
            prod = frequency;
        }}
    BestSellingProduct.innerHTML = prod;
}

//end

//Most profitable product logic
function mostProfitableProduct(){
    let profitableItems = {};
    for(let sale of salesHistory){
        if(profitableItems[sale.product]){
          profitableItems[sale.product] += sale.profit;
        }else{
            profitableItems[sale.product] = sale.profit
        }
    }

    let mostProfit = 0;
    let profitableItem  = "";
    for(let item in profitableItems){
        if(profitableItems[item] > mostProfit){
            mostProfit = profitableItems[item];
            profitableItem = item;
        }
    }
    profitableProduct.innerHTML = profitableItem;
}

//end

//stock Alerts Logic
function stockAlert(product){
   if(product.stock <= 5){
    return alert(`product ${product.item} is running low its ${product.stock} items left`)
   }
}


//end

//Load Page

window.onload = () => {
    displaying();              // show products
    totalSalesRevenue();       // recalc revenue
    profitTotal();             // recalc profit
    bestProduct();             // best seller
    mostProfitableProduct();   // top profit
    stockTotal();
    dashboardAlert();
};

function displaying(deflt = products){
    display.innerHTML = "";
    deflt.forEach((el, index) => {
    let list = document.createElement("li")
    list.innerHTML = `Product:${el.item} || Quantity:${el.stock} || CostPrice:${el.buy} || SellPrice:${el.price} <button data-index="${index}">Edit</button>`;// data-index means “This button belongs to products[index]”
    display.appendChild(list);
    });
}

display.addEventListener("click",function(e){// this is event delegation attach listener to the parent so it reads any child that is clicked,Thats why we used display instead of single attachments;
    if(e.target.tagName === "BUTTON"){
        let index = e.target.dataset.index;
        openForm(index);
    }
});


let currentIndex = null;
function openForm(index){
formSection.style.display = "block";
let product = products[index];
editPrice.value = product.price;
editSTock.value = product.stock;
editCost.value = product.buy;
currentIndex = index;
}


saveEditButton.addEventListener("click",()=>{
      let productChanged = products[currentIndex];
        let newPrice = Number(editPrice.value);
        let newCost = Number(editCost.value);
        let newStock = Number(editSTock.value);
        productChanged.price = newPrice;
        productChanged.stock = newStock;
        productChanged.buy = newCost;  

           localStorage.setItem("items", JSON.stringify(products));

    // Re-render inventory list
    displaying();

    // Hide the form
    formSection.style.display = "none";

    // Reset currentEditIndex
    currentIndex = null;
    })

cancelEditButton.addEventListener("click",()=>{
    formSection.style.display = "none";
})

searchBar.addEventListener("input",()=>{
    let searchedWord = searchBar.value.toLowerCase();
    let searching = products.filter(word => word.item.toLowerCase().includes(searchedWord));
    displaying(searching);
})
