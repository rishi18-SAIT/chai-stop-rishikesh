
const orderList = document.getElementById("order-list");
const orderCount = document.getElementById("order-count");
const emptyMsg = document.getElementById("empty-msg");



export default function renderOrder(order) {

    const li = document.createElement("li");

    li.className = "order";
    li.dataset.id = order.id;

    const name = document.createElement("span");

    name.textContent =
        order.name + " — " +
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




export function updateCount() {

    const count = orderList.children.length;

    orderCount.textContent = "(" + count + ")";

    emptyMsg.hidden = count > 0;

}
