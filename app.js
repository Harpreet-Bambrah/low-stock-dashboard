const search = document.querySelector("#search");
const reorder = document.querySelector("#reorder");
const items = document.querySelector("#items");

function getStatus(item) {
  if (item.stock === 0) {
    return { label: "Out of stock", color: "danger" };
  }
  if (item.stock <= item.reorderAt) {
    return { label: "Low stock", color: "warning" };
  }
  return { label: "In stock", color: "success" };
}

function renderInventory() {
  const query = search.value.trim().toLowerCase();
  const matches = inventory.filter((item) => {
    const searchable = [item.sku, item.name, item.category].join(" ").toLowerCase();
    return searchable.includes(query) && (!reorder.checked || item.stock <= item.reorderAt);
  });

  items.replaceChildren();
  for (const item of matches) {
    const row = items.insertRow();
    for (const value of [item.name + " · " + item.sku, item.category, item.stock, item.reorderAt]) {
      row.insertCell().textContent = value;
    }
    const status = getStatus(item);
    const badge = document.createElement("span");
    badge.className = "badge text-bg-" + status.color;
    badge.textContent = status.label;
    row.insertCell().append(badge);
  }
  if (matches.length === 0) {
    const cell = items.insertRow().insertCell();
    cell.colSpan = 5;
    cell.textContent = "No items match your filters.";
  }
  document.querySelector("#results").textContent = matches.length + " of " + inventory.length + " items";
}

document.querySelector("#total").textContent = inventory.length;
document.querySelector("#low").textContent = inventory.filter((item) => getStatus(item).label === "Low stock").length;
document.querySelector("#out").textContent = inventory.filter((item) => item.stock === 0).length;
search.addEventListener("input", renderInventory);
reorder.addEventListener("change", renderInventory);
renderInventory();
