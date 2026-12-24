// Bài thi CSE122: viết JavaScript tại đây.
let nutThem = document.querySelectorAll(".add-to-cart");
let tenMon = document.querySelectorAll(".card h3");
let gioHang = document.getElementById("cart-body");
let soLuong = [0, 0, 0];

for (let i = 0; i < nutThem.length; i++) {
    nutThem[i].onclick = function () {
        soLuong[i]++;
        hienGioHang();
    };
}

function hienGioHang() {
    gioHang.innerHTML = "";
    let tongMon = 0;
    let tongTien = 0;

    for (let i = 0; i < nutThem.length; i++) {
        if (soLuong[i] > 0) {
            let gia = Number(nutThem[i].getAttribute("data-price"));
            let thanhTien = gia * soLuong[i];

            gioHang.innerHTML += "<tr>" +
                "<td>" + tenMon[i].textContent + "</td>" +
                "<td>" + gia.toLocaleString("vi-VN") + " đ</td>" +
                "<td>" + soLuong[i] + "</td>" +
                "<td>" + thanhTien.toLocaleString("vi-VN") + " đ</td>" +
                "<td></td></tr>";

            tongMon += soLuong[i];
            tongTien += thanhTien;
        }
    }

    document.getElementById("cart-count").textContent = tongMon;
    document.getElementById("cart-total").textContent =
        tongTien.toLocaleString("vi-VN") + " đ";
}