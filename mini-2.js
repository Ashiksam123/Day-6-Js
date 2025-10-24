let inventory = [
    { name: "Apple", quantity: 50 },
    { name: "Banana", quantity: 30 },
    { name: "Orange", quantity: 20 }
];

function addProduct(name, quantity) {
    const existingProduct = inventory.find(product => product.name === name);
    if (existingProduct) {
        existingProduct.quantity += quantity;
    } else {
        inventory.push({ name, quantity });
    }
    displayInventory();
}

function removeProduct(name) {
    inventory = inventory.filter(product => product.name !== name);
    displayInventory();
}

function displayInventory() {
    console.log("Current Inventory:");
    inventory.forEach(product => {
        console.log(`- ${product.name}: ${product.quantity}`);
    });
}

addProduct("Mango", 15);
removeProduct("Banana");
addProduct("Apple", 10);     
