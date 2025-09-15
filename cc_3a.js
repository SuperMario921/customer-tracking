// Coding Challenge 3a

const customers = [
    { name: "John Hanna", email: "johnhanna@gmail.com", purchases: ["Shoes", "Pants"] },
    { name: "Daniel Habashy", email: "dhabashy97@hotmail.com", purchases: ["Suit"] },
    { name: "Tony Guirguis", email: "tonyguiguis24@yahoo.com", purchases: ["Shirt", "Hat"] }
    ];

    customers.push({
        name: "Peter Michaels", email: "petermk94@gmail.com", purchases: ["Watch"]
         });
    customers.shift();
    
customers[0].email= "habashydan1997@yahoo.com";
customers[0].purchases.push("Socks");

customers.forEach(customer => {
    console.log(`${customer.name} (${customer.email}) has ${customer.purchases.length} purchases.`);
});
