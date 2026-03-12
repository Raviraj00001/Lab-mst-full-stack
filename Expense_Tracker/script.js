let expenses = [];
let editIndex = null;

document.getElementById("addBtn").addEventListener("click", addExpense);

function addExpense() {
  let name = document.getElementById("expenseName").value.trim();
  let amount = Number(document.getElementById("amount").value);
  let category = document.getElementById("category").value;

  if (!name || isNaN(amount) || amount <= 0) {
    alert("Enter valid details!");
    return;
  }

  if (editIndex !== null) {
    expenses[editIndex] = { name, amount, category };
    editIndex = null;
  } else {
    expenses.push({ name, amount, category });
  }

  showExpenses();
  showTotal();
  clearForm();
}

function showExpenses() {
  let tbody = document.querySelector("tbody");
  tbody.innerHTML = "";

  expenses.forEach((exp, i) => {
    let row = document.createElement("tr");
    row.innerHTML = `
      <td>${exp.name}</td>
      <td>${exp.amount.toFixed(2)}</td>
      <td>${exp.category}</td>
      <td>
        <button class="editBtn" data-index="${i}">Edit</button>
        <button class="deleteBtn" data-index="${i}">Delete</button>
      </td>
    `;
    tbody.appendChild(row);
  });

  document.querySelectorAll(".editBtn").forEach(btn =>
    btn.addEventListener("click", () => editExpense(btn.dataset.index))
  );
  document.querySelectorAll(".deleteBtn").forEach(btn =>
    btn.addEventListener("click", () => deleteExpense(btn.dataset.index))
  );
}

function editExpense(i) {
  let exp = expenses[i];
  document.getElementById("expenseName").value = exp.name;
  document.getElementById("amount").value = exp.amount;
  document.getElementById("category").value = exp.category;
  editIndex = i;
}

function deleteExpense(i) {
  expenses.splice(i, 1);
  showExpenses();
  showTotal();
  saveToLocal();
}

function showTotal() {
  let total = expenses.reduce((sum, e) => sum + e.amount, 0);
  document.getElementById("total").textContent = total.toFixed(2);
}

function clearForm() {
  document.getElementById("expenseName").value = "";
  document.getElementById("amount").value = "";
  document.getElementById("category").value = "Food";
}
