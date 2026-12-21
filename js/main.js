import renderOrder, {updateCount} from "./ui.js";

import { formatRupees,calcTotal } from "./utils/money.js";


// B1

const title = document.getElementById("title");
const clock = document.getElementById("clock");
const form = document.getElementById("order-form");
const nameInput = document.getElementById("customer");
const drinkSelect = document.getElementById("drink");
const qtyInput = document.getElementById("qty");
const total = document.getElementById("total");
const error = document.getElementById("error");
const orderList = document.getElementById("order-list");
const orderCount = document.getElementById("order-count");
const emptyMsg = document.getElementById("empty-msg");
const toast = document.getElementById("toast");


//B2

const options = drinkSelect.querySelectorAll("option");

console.log("Total drinks:", options.length);


// B3

const today = new Date();

title.textContent = "Chai Stop — Order Board · " +
    today.toLocaleDateString("en-GB", {
        weekday: "short",
        day: "2-digit",
        month: "short"
    });


// // B4

// function renderOrder(order) {

//     const li = document.createElement("li");

//     li.className = "order";

//     li.dataset.id = order.id;

//     const name = document.createElement("span");

//     name.textContent = order.name + " — " +
//         order.qty + " × " +
//         order.drink + " — Rs. " +
//         order.total;

//     const doneButton = document.createElement("button");

//     doneButton.className = "btn-done";

//     doneButton.textContent = "Done";

//     const deleteButton = document.createElement("button");

//     deleteButton.className = "btn-delete";

//     deleteButton.textContent = "Delete";

//     li.append(name, doneButton, deleteButton);

//     orderList.append(li);
// }



// // B5.

// function updateCount() {

//     const count = orderList.children.length;

//     orderCount.textContent = "(" + count + ")";

//     if (count > 0) {
//         emptyMsg.hidden = true;
//     } else {
//         emptyMsg.hidden = false;
//     }
// }


// updateCount();



//C1

const nameCount = document.querySelector("#name-count");

nameInput.addEventListener("input", function () {

    const length = nameInput.value.length;

    nameCount.textContent = length + " / 20";

    if (length > 20) {
        nameCount.classList.add("over");
    } else {
        nameCount.classList.remove("over");
    }

});

//C2


function updateTotal() {

    const price = Number(
        drinkSelect.selectedOptions[0].dataset.price
    );

    const quantity = Number(qtyInput.value);

    const result = calcTotal(price, quantity);

    total.textContent = formatRupees(result);

}

drinkSelect.addEventListener("change", updateTotal);

qtyInput.addEventListener("input", updateTotal);






// C3

let orderId = 1;

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = nameInput.value.trim();

    const drink = drinkSelect.value;

    const quantity = Number(qtyInput.value);

    // Validate name

    if (name === "") {

        error.textContent = "Please enter customer name.";

        error.hidden = false;

        return;
    }

     //Validate quantity
    if (
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 10
    ) {

        error.textContent = "Quantity must be between 1 and 10.";

        error.hidden = false;

        return;
    }

    // Valid form (hide error)

    error.hidden = true;

    const price = Number(
        drinkSelect.selectedOptions[0].dataset.price
    );

    //C4

    const order = {

        id: orderId++,

        name: name,

        drink: drink,

        qty: quantity,

        total: calcTotal(price,quantity)

    };


    renderOrder(order);

  

    updateCount();

   showToast(name);

    form.reset();

  

    updateTotal();

    nameCount.textContent = "0 / 20";

    nameCount.classList.remove("over");

});


// C5. 

orderList.addEventListener("click", function (event) {

    const clickedButton = event.target;

    const order = clickedButton.closest(".order");

    if (!order) {
        return;
    }

  

    if (clickedButton.classList.contains("btn-done")) {

        order.classList.toggle("done");

    }

  

    if (clickedButton.classList.contains("btn-delete")) {

        order.remove();

        updateCount();

    }

});


updateCount();

updateTotal();



// E1: 

function updateClock() {

    const currentTime = new Date();

    clock.textContent = currentTime.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

}


updateClock();


setInterval(updateClock, 1000);

//E2:


let toastTimer;

function showToast(customerName) {

    toast.textContent = "Order added for " + customerName;

    toast.hidden = false;

    
    clearTimeout(toastTimer);

   
    toastTimer = setTimeout(function () {

        toast.hidden = true;

    }, 3000);

}

