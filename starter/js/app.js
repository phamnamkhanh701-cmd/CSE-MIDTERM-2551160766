let cart = [];

let clearCartBtn = document.querySelector("#cart button");
let totalMoneySpan = document.querySelectorAll("#cart span")[1];

function formatMoney(number) {
  return number.toLocaleString("vi-VN") + " đ";
}

function addToCart(name, price) {
  let found = false;

  for (let i = 0; i < cart.length; i++) {
    if (cart[i].name === name) {
      cart[i].quantity = cart[i].quantity + 1;
      found = true;
      break;
    }
  }

  if (!found) {
    let img = "assets/images/item-01.jpg";
    if (name === "Gói Yoga Thư Giãn") {
      img = "assets/images/item-02.jpg";
    } else if (name === "Gói PT Cá Nhân") {
      img = "assets/images/item-03.jpg";
    }

    cart.push({
      name: name,
      price: price,
      image: img,
      quantity: 1
    });
  }

  renderCart();
}

function changeQuantity(index, change) {
  let newQty = cart[index].quantity + change;
  if (newQty >= 1) {
    cart[index].quantity = newQty;
    renderCart();
  }
}

function removeItem(index) {
  cart.splice(index, 1);
  renderCart();
}

clearCartBtn.addEventListener("click", function () {
  cart = [];
  renderCart();
});

function renderCart() {
  let cartBody = document.getElementById("cart-items");
  let html = "";
  let totalCount = 0;
  let totalMoney = 0;

  for (let i = 0; i < cart.length; i++) {
    let item = cart[i];
    let lineTotal = item.price * item.quantity;

    totalCount = totalCount + item.quantity;
    totalMoney = totalMoney + lineTotal;

    html += "<tr>";
    html += "<td><img src='" + item.image + "' width='45' class='me-2 rounded'><strong>" + item.name + "</strong></td>";
    html += "<td>" + formatMoney(item.price) + "</td>";
    html += "<td>";
    html += "<button type='button' class='btn btn-sm btn-outline-secondary' onclick='changeQuantity(" + i + ", -1)'>-</button>";
    html += "<span class='mx-2 fw-bold'>" + item.quantity + "</span>";
    html += "<button type='button' class='btn btn-sm btn-outline-secondary' onclick='changeQuantity(" + i + ", 1)'>+</button>";
    html += "</td>";
    html += "<td class='fw-bold' style='color:#08792e'>" + formatMoney(lineTotal) + "</td>";
    html += "<td><button type='button' class='btn btn-sm text-danger' onclick='removeItem(" + i + ")'>Xóa</button></td>";
    html += "</tr>";
  }

  cartBody.innerHTML = html;
  document.getElementById("GioHang").textContent = totalCount;
  totalMoneySpan.textContent = formatMoney(totalMoney);
}

document.getElementById("checkout").addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("TenKH").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("SDT").value.trim();

  if (cart.length === 0) {
    alert("Giỏ hàng đang trống, vui lòng chọn ít nhất 1 gói tập!");
    return;
  }

  if (name === "" || email === "" || phone === "") {
    alert("Vui lòng nhập đầy đủ họ tên, email và số điện thoại!");
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    alert("Email không hợp lệ!");
    return;
  }

  if (!/^[0-9]{10}$/.test(phone)) {
    alert("Số điện thoại phải gồm đúng 10 chữ số!");
    return;
  }

  alert("Đã đặt gói tập thành công! Cảm ơn " + name + " đã đặt gói tập tại Fitlife.");

  document.getElementById("checkout").reset();
});
