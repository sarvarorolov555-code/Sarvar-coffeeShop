// class Animal{
//     legs;
//     name;
//     color;
//     constructor(name, color, legs){
//         this.name = name
//         this.color = color
//         this.legs = legs
//     }
// }


// class Cats extends Animal{
//     height;
//     constructor(name, color, legs, height){
//         super();
//         this.height = height
//     }
// }

// let mosh = new Cats("mosh", "black", "4", "40");






// very easy
// class Employee {
//   constructor(first, last) {
//     this.fullname = first + " " + last;
//   }
// }
// let fullname = new Employee("Sarvar", "Orolov")
// console.log(fullname);


// very hard
class CoffeeShop {
    name;
    menu;
    orders;
	constructor (name, menu ) {
		this.name = name
        this.menu = menu
        this.orders = []
	}
    addOrder(order){
        let menuItems = this.menu.map((e)=>e.item);
        if(menuItems.includes(order)){
            this.orders.push(order)
        }else{
            return "This item is currently unavailable!";
        }
    }
    fullfillOrder(){
        if(this.orders.length > 0){
            return this.orders.shift()
        }else{
            return "All orders have been fulfilled"
        }
    }
    listOrders(){
        return this.orders
    }
    dueAmount(){
    let summ = 0;
    for (const order of this.orders) {
        let item = this.menu.find((m) => m.item === order);
        if (item) {
            summ += Number(item.price);
        }
    }
    return summ;
    }
    cheapesOnly(){
    let cheapest = this.menu.reduce((min, item) => {
        return Number(item.price) < Number(min.price) ? item : min;
    });
    return cheapest.item;
    }
    drinkOnly(){
        return this.menu.filter((a) => a.type == "Drink").map((b) => [b.item, b.price])
    }
    foodOnly(){
        return this.menu.filter((a) => a.type == "Food").map((b) => [b.item, b.price])
    }
}


let menu = [
    {item:"Coffee", type:"Drink", price:"5"},
    {item:"Capuchino", type:"Drink", price:"10"},
    {item:"Choy", type:"Drink", price:"2"},
    {item:"HotDog", type:"Food", price:"20"},
    {item:"Pizza", type:"Food", price:"42"},
    {item:"Pepsi", type:"Drink", price:"15"},
    {item:"Burger", type:"Food", price:"35"},
    {item:"Sandwich", type:"Food", price:"25"},
]

let t = new CoffeeShop("SARVARXONJONBEK", menu)

t.addOrder("HotDog")
t.addOrder("Pepsi")
t.addOrder("Pizza")
t.addOrder("Choy")
t.addOrder("cola")
t.addOrder("Burger")





console.log(t.listOrders());
 
console.log(t.dueAmount());

console.log(t.cheapesOnly());

console.log(t.drinkOnly())

console.log(t.foodOnly())
