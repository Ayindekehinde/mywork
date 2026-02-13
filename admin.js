const adminBody = document.getElementById("admin-body");

document.addEventListener("DOMContentLoaded", () => { 
  const adminBody = document.getElementById("admin-body");

    let pendingOrders = JSON.parse(localStorage.getItem("pendingOrders")) || [];
     let approvedOrders = JSON.parse(localStorage.getItem("approvedOrders")) || [];
    
    function renderAdminTable() { adminBody.innerHTML = ""; 
      if (pendingOrders.length === 0) {
         adminBody.innerHTML = "<tr><td colspan='3'>No pending orders.</td></tr>";
          return; }
    
    pendingOrders.forEach((order, index) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${order.name}</td>
        <td>${order.price}</td>
        <td><button onclick="confirmOrder(${index})">Confirm</button></td>
      `;
      adminBody.appendChild(row);
    });
    
    }
    
    window.confirmOrder = function(index) { const confirmedOrder = pendingOrders.splice(index, 1)[0]; approvedOrders.push(confirmedOrder); localStorage.setItem("pendingOrders", JSON.stringify(pendingOrders)); localStorage.setItem("approvedOrders", JSON.stringify(approvedOrders)); renderAdminTable(); alert("Order confirmed and moved to approved list."); };
    
    renderAdminTable(); });