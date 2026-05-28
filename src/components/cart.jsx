function Cart({ cart }) {

    let total = 0;

    cart.forEach(item => {
        total += item.price;
    });

    async function placeOrder() {

        const orderData = {
            customerName: "Aryan",
            items: cart,
            totalPrice: total
        };

        const response = await fetch(
            "http://localhost:5000/place-order",
            {
                method: "POST",

                headers: {
                    "Content-Type":"application/json"
                },

                body: JSON.stringify(orderData)
            }
        );

        const data = await response.json();

        alert(data.message);
    }

    return (

        <div>

            <h2>Cart</h2>

            {
                cart.map((item,index) => (

                    <p key={index}>
                        {item.name} - ₹{item.price}
                    </p>
                ))
            }

            <h3>Total: ₹{total}</h3>

            <button onClick={placeOrder}>
                Place Order
            </button>

        </div>
    );
}

export default Cart;