
class FoodBeverage {
    constructor(name, price, discount, expiryDate, weight, category) {
        super(name, price, discount, category);
        this.name = name;
        this.price = price;
        this.discount = discount;
        this.expiryDate = expiryDate;
        this.weight = weight;
        
    }
}


class Fashion extends Product {
    constructor(name, price, discount, size, color, brand, category){
        super(name, price, discount, category);
        this.name = name;
        this.price = price;
        this.discount = discount;
        this.size = size;
        this.color = color;
        this.brand = brand;
        
    }
}


class Electronic {
    constructor(name, price, discount, brand, warranty) {
        this.name = name;
        this.price = price;
        this.discount = discount;
        this.brand = brand;
        this.warranty = warranty;
    }
}


const aqua = new FoodBeverage(
    "Aqua",
    5000,
    10,
    "2027-01-01",
    "600ml"
);


const tshirt = new Fashion(
    "Kaos Polos",
    100000,
    15,
    "L",
    "Hitam",
    "Uniqlo"
);


const tv = new Electronic(
    "Smart TV",
    5000000,
    20,
    "Samsung",
    "2 Tahun"
);


console.log(aqua);
console.log(tshirt);
console.log(tv);