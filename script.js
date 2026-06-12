const menuContainer = document.getElementById("menu-container");

async function getMenu() {
    try {

        const response = await fetch(
            "https://raw.githubusercontent.com/saksham-accio/f2_contest_3/main/food.json"
        );

        const data = await response.json();

        displayMenu(data);

        return data;

    } catch (error) {
        console.log("Error fetching menu:", error);
    }
}

function displayMenu(items) {

    menuContainer.innerHTML = "";

    items.forEach(item => {

        menuContainer.innerHTML += `
            <div class="card">
                <img src="${item.imgSrc}" alt="${item.name}">
                <div class="card-content">
                    <h3>${item.name}</h3>
                    <p>${item.dsc}</p>
                    <p class="price">$${item.price}</p>
                </div>
            </div>
        `;
    });
}

function TakeOrder() {

    return new Promise((resolve) => {

        setTimeout(() => {

            const burgers = [
                "Cheeseburger",
                "Veg Burger",
                "Chicken Burger",
                "Double Burger",
                "Zinger Burger",
                "Classic Burger"
            ];

            const order = {
                burgers: []
            };

            for(let i=0;i<3;i++){
                const randomIndex =
                    Math.floor(Math.random() * burgers.length);

                order.burgers.push(burgers[randomIndex]);
            }

            console.log("Order Taken:", order);

            resolve(order);

        }, 2500);
    });
}

function orderPrep() {

    return new Promise((resolve) => {

        setTimeout(() => {

            const status = {
                order_status: true,
                paid: false
            };

            console.log("Order Prepared");

            resolve(status);

        }, 1500);

    });
}

function payOrder() {

    return new Promise((resolve) => {

        setTimeout(() => {

            const paymentStatus = {
                order_status: true,
                paid: true
            };

            console.log("Payment Successful");

            resolve(paymentStatus);

        }, 1000);

    });
}

function thankyouFnc() {
    alert("Thank you for eating with us today!");
}

window.onload = async () => {

    try {

        await getMenu();

        TakeOrder()
            .then((order) => {
                console.log(order);
                return orderPrep();
            })
            .then((status) => {
                console.log(status);
                return payOrder();
            })
            .then((payment) => {
                console.log(payment);

                if (payment.paid) {
                    thankyouFnc();
                }
            })
            .catch((error) => {
                console.log("Something went wrong:", error);
            });

    } catch (error) {
        console.log(error);
    }
};