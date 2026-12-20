var myCustomItems = [
  // এখানে আপনার আসল পোশাকগুলো একটি একটি করে যোগ বা পরিবর্তন করুন:
  { cat: "men", code: "M-101", name: "প্রিমিয়াম পাঞ্জাবি", price: 1500, img: "" },
  { cat: "women", code: "W-101", name: "জর্জেট থ্রি-পিস", price: 1800, img: "" },
  { cat: "kids", code: "K-101", name: "বেবি কটন সেট", price: 950, img: "" }
];

var allProducts = myCustomItems.slice();

var cats = [
  { key: "men", prefix: "M-", label: "ছেলেদের পোশাক", price: 1500 },
  { key: "women", prefix: "W-", label: "মেয়েদের পোশাক", price: 1800 },
  { key: "kids", prefix: "K-", label: "বাচ্চাদের পোশাক", price: 950 }
];

for (var c = 0; c < cats.length; c++) {
  var count = 0;
  for (var x = 0; x < myCustomItems.length; x++) {
    if (myCustomItems[x].cat === cats[c].key) count++;
  }
  for (var i = count + 1; i <= 100; i++) {
    allProducts.push({
      cat: cats[c].key,
      code: cats[c].prefix + (100 + i),
      name: cats[c].label + " #" + i,
      price: cats[c].price,
      img: ""
    });
  }
}
