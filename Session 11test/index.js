let products = [
{ id: "P01", name: "Laptop MacBook Pro M3", price: 2000, category: "Laptop", inStock: true },
{ id: "P02", name: "Chuột không day Logitech", price: 45, category: "Phu kien", inStock: true },
{ id: "P03", name: "Bàn phím cơ Keychron", price: 95, category: "Phu kien", inStock: false },
{ id: "P04", name: "Màn hình Dell UltraSharp", price: 450, category: "Man hinh", inStock: true },
{ id: "P05", name: "Tai nghe Sony WH-1000XM5", price: 350, category: "Phụ kiện", inStock: true }

];

const Detailproduct = ((id) => {

    let product = products.find(products => products.id == id);

    if(product){
        console.log(product);
    }else{
        console.log("Không tìm thấy sản phẩm ");
          }
});
 

const PriceValid = () => {
  let isValid = products.every(products => products.price > 0);
  if (isValid) {
    console.log("Dữ liệu bảng giá hợp lệ");
  } else {
    console.log("Phát hiện sản phẩm chưa cập nhật giá");
  }
};


Detailproduct("P03")
PriceValid()