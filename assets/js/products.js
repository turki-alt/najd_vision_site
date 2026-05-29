const whatsappNumber = "966555816680";

const products = [
  {
    name:  "2 كيمرات مراقبة HIKVISION",
    price: "1150 ريال",
    image: "assets/images/product1.jpg",
    description: "نظام كاميرات DVR متكامل بدقة عالية يشمل كاميرات داخلية وخارجية وجهاز تسجيل وهارد ديسك، مع التمديدات والتركيب وربط النظام بالجوال لضمان مراقبة موثوقة وسهلة من أي مكان."
  },
  {
    name:  "4 كيمرات مراقبة HIKVISION",
    price: "1800 ريال",
    image: "assets/images/product2.jpg",
    description: "نظام كاميرات DVR متكامل بدقة عالية يشمل كاميرات داخلية وخارجية وجهاز تسجيل وهارد ديسك، مع التمديدات والتركيب وربط النظام بالجوال لضمان مراقبة موثوقة وسهلة من أي مكان."
  },
  {
    name: "انتركوم ذكي للأبوابEZVIZ HP7",
    price: "790 ريال",
    image: "assets/images/product3.jpg",
    description:"انتركوم فيديو ذكي يتيح مشاهدة الزائر والتحدث معه وفتح الباب من الجوال بكل سهولة، مناسب للمنازل والفلل مع تركيب وبرمجة احترافية."
  },
  {
    name:  "3  كيمرات مراقبة شبكية IP HIKVISION",
    price: "1950 ريال",
    image: "assets/images/product4.jpg",
    description: "نظام كاميرات شبكية IP متكامل يشمل الكاميرات وجهاز التسجيل NVR والتوصيلات اللازمة، مع التركيب والبرمجة وربط النظام بالجوال لضمان مراقبة آمنة وسهلة من أي مكان."
  },
  {
    name:"كاميرا EZVIZ الذكية",
    price: "190 ريال",
    image: "assets/images/product5.jpg",
    description: "كاميرا مراقبة ذكية توفر مشاهدة مباشرة من الجوال، دوران 360 درجة، رؤية ليلية وصوت ثنائي الاتجاه."
  },
  {
    name: "تركيب وصيانة كاميرات و الشبكات",
    price: "حسب الطلب",
    image: "assets/images/product6.jpg",
    description: "تركيب، برمجة، صيانة وربط الكاميرات , الشبكات  ."
  }
];

const grid = document.getElementById("productsGrid");
const searchInput = document.getElementById("searchInput");

function renderProducts(list) {
  grid.innerHTML = "";

  list.forEach(product => {
    const message = encodeURIComponent(`السلام عليكم، أرغب بطلب: ${product.name} - السعر: ${product.price}`);
    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <div class="product-content">
        <h2>${product.name}</h2>
        <p>${product.description}</p>
        <strong class="price">${product.price}</strong>
        <div class="actions">
          <a class="whatsapp-btn" href="https://wa.me/${whatsappNumber}?text=${message}" target="_blank">طلب واتساب</a>
          <a class="details-btn" href="https://wa.me/${whatsappNumber}?text=${message}" target="_blank">استفسار</a>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });
}

searchInput.addEventListener("input", () => {
  const value = searchInput.value.trim();
  const filtered = products.filter(product =>
    product.name.includes(value) || product.description.includes(value)
  );
  renderProducts(filtered);
});

renderProducts(products);
