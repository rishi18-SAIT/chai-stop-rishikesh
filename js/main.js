
// B1

const title = document.getElementById("title");
const clock = document.getElementById("clock");
const form = document.getElementById("order-form");
const nameInput = document.getElementById("customer");
const drinkSelect = document.getElementById("drink");
const qtyInput = document.getElementById("qty");
const total = document.querySelector(".total");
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


// B4

function renderOrder(order) {

    const li = document.createElement("li");

    li.className = "order";

    li.dataset.id = order.id;

    const name = document.createElement("span");

    name.textContent = order.name + " — " +
        order.qty + " × " +
        order.drink + " — Rs. " +
        order.total;

    const doneButton = document.createElement("button");

    doneButton.className = "btn-done";

    doneButton.textContent = "Done";

    const deleteButton = document.createElement("button");

    deleteButton.className = "btn-delete";

    deleteButton.textContent = "Delete";

    li.append(name, doneButton, deleteButton);

    orderList.append(li);
}

renderOrder({
    id: 1,
    name: "Priya",
    drink: "Masala chai",
    qty: 2,
    total: 60
});

renderOrder({
    id: 2,
    name: "Rahul",
    drink: "Filter coffee",
    qty: 1,
    total: 40
});


// B5.

function updateCount() {

    const count = orderList.children.length;

    orderCount.textContent = "(" + count + ")";

    if (count > 0) {
        emptyMsg.hidden = true;
    } else {
        emptyMsg.hidden = false;
    }
}


updateCount();



