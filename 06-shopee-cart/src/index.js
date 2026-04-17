import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";

const myCart = [];
const myWhishList = [];

console.log("Welcome to the your Shopee Cart!");

//criando tres itens
const item1 = await createItem("tracksuit", 290.90, 1);
const item2 = await createItem(" Conjunto Central Cee ", 93.67, 1);
const item3 = await createItem("Air max Tn3 grey ", 350.90, 1);
const item4 = await createItem("Calça moletom balão", 89.90, 2);
const item5 = await createItem("Camisa canelada", 25.90, 4);

// adicionei dois itens ao carrinho
await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);
await cartService.addItem(myCart, item3);
await cartService.addItem(myCart, item4);
await cartService.addItem(myCart, item5);

await cartService.removeItem(myCart, item2);
await cartService.removeItem(myCart, item2);
await cartService.removeItem(myCart, item3);


myWhishList.push(item1);
myWhishList.push(item2);
myWhishList.push(item3);
myWhishList.push(item4);
myWhishList.push(item5);


// deletei dois itens do carrinho
// await cartService.deleteItem(myCart, item2.name);
// await cartService.deleteItem(myCart, item1.name);


console.log("\n WhishList:");
console.log(myWhishList);

await cartService.displaycart(myCart);

await cartService.calculateTotal(myCart);