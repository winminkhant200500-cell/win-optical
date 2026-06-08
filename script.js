function order(productName, price) {
    // Order ID ကို အင်္ဂလိပ်လိုပဲ ထားရှိပါမည်
    const orderId = "ORD-" + Math.floor(Math.random() * 900000 + 100000);
    
    const message = `Thank you for your order at Win Optical!\n\n` +
                    `Order Details:\n` +
                    `-------------------------\n` +
                    `Order ID: ${orderId}\n` +
                    `Product: ${productName}\n` +
                    `Price: $${price}.00\n\n` +
                    `Please complete payment to Account Name: Win Min Khant`;
                    
    alert(message);
}
