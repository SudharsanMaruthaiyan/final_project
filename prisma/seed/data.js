const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const products = [
  {
    product_title: "iPhone 15 Pro",
    product_description:
      "Apple iPhone 15 Pro with A17 Pro chip, titanium design, and advanced camera system.",
    product_price: "129999",
    product_discountPercentage: "10",
    product_rating: "4.8",
    product_brand: "Apple",
    product_thumbnail:
      "https://dummyjson.com/image/400x400/0088cc/ffffff?text=iPhone+15",
    product_images: [
      "https://dummyjson.com/image/600x600/0088cc/ffffff?text=iPhone+Front",
      "https://dummyjson.com/image/600x600/0088cc/ffffff?text=iPhone+Back",
    ],
    proudct_tags: ["electronics", "smartphone", "apple"],
  },
  {
    product_title: "Samsung Galaxy S24 Ultra",
    product_description:
      "Premium Samsung smartphone with a powerful camera, S Pen, and AMOLED display.",
    product_price: "119999",
    product_discountPercentage: "12",
    product_rating: "4.9",
    product_brand: "Samsung",
    product_thumbnail:
      "https://dummyjson.com/image/400x400/333333/ffffff?text=Galaxy+S24",
    product_images: [
      "https://dummyjson.com/image/600x600/333333/ffffff?text=Galaxy+Front",
      "https://dummyjson.com/image/600x600/333333/ffffff?text=Galaxy+Back",
    ],
    proudct_tags: ["electronics", "smartphone", "android"],
  },
  {
    product_title: "MacBook Air M3",
    product_description:
      "Lightweight Apple laptop powered by the M3 chip with excellent battery life.",
    product_price: "114999",
    product_discountPercentage: "8",
    product_rating: "4.7",
    product_brand: "Apple",
    product_thumbnail:
      "https://dummyjson.com/image/400x400/aaaaaa/000000?text=MacBook+Air",
    product_images: [
      "https://dummyjson.com/image/600x600/aaaaaa/000000?text=MacBook+Front",
      "https://dummyjson.com/image/600x600/aaaaaa/000000?text=MacBook+Side",
    ],
    proudct_tags: ["electronics", "laptop", "apple"],
  },
  {
    product_title: "Sony WH-1000XM5",
    product_description:
      "Wireless noise-cancelling headphones with premium sound quality and long battery life.",
    product_price: "29999",
    product_discountPercentage: "15",
    product_rating: "4.6",
    product_brand: "Sony",
    product_thumbnail:
      "https://dummyjson.com/image/400x400/222222/ffffff?text=Sony+Headphones",
    product_images: [
      "https://dummyjson.com/image/600x600/222222/ffffff?text=Headphones+Front",
      "https://dummyjson.com/image/600x600/222222/ffffff?text=Headphones+Side",
    ],
    proudct_tags: ["electronics", "headphones", "audio"],
  },
  {
    product_title: "Nike Air Max 270",
    product_description:
      "Comfortable everyday sneakers featuring Air cushioning and a stylish modern design.",
    product_price: "12995",
    product_discountPercentage: "20",
    product_rating: "4.5",
    product_brand: "Nike",
    product_thumbnail:
      "https://dummyjson.com/image/400x400/eeeeee/000000?text=Nike+Shoes",
    product_images: [
      "https://dummyjson.com/image/600x600/eeeeee/000000?text=Nike+Side",
      "https://dummyjson.com/image/600x600/eeeeee/000000?text=Nike+Top",
    ],
    proudct_tags: ["fashion", "shoes", "sports"],
  },
  {
    product_title: "Canon EOS R50",
    product_description:
      "Mirrorless digital camera designed for photography, content creation, and vlogging.",
    product_price: "65999",
    product_discountPercentage: "10",
    product_rating: "4.7",
    product_brand: "Canon",
    product_thumbnail:
      "https://dummyjson.com/image/400x400/555555/ffffff?text=Canon+Camera",
    product_images: [
      "https://dummyjson.com/image/600x600/555555/ffffff?text=Canon+Front",
      "https://dummyjson.com/image/600x600/555555/ffffff?text=Canon+Back",
    ],
    proudct_tags: ["electronics", "camera", "photography"],
  },
  {
    product_title: "Apple Watch Series 9",
    product_description:
      "Smartwatch with health tracking, fitness monitoring, and a bright Retina display.",
    product_price: "41999",
    product_discountPercentage: "18",
    product_rating: "4.6",
    product_brand: "Apple",
    product_thumbnail:
      "https://dummyjson.com/image/400x400/cc3333/ffffff?text=Apple+Watch",
    product_images: [
      "https://dummyjson.com/image/600x600/cc3333/ffffff?text=Watch+Front",
      "https://dummyjson.com/image/600x600/cc3333/ffffff?text=Watch+Side",
    ],
    proudct_tags: ["electronics", "smartwatch", "wearables"],
  },
  {
    product_title: "Dell XPS 13",
    product_description:
      "Premium ultrabook featuring a compact design, high-resolution display, and Intel processor.",
    product_price: "99999",
    product_discountPercentage: "12",
    product_rating: "4.5",
    product_brand: "Dell",
    product_thumbnail:
      "https://dummyjson.com/image/400x400/777777/ffffff?text=Dell+XPS",
    product_images: [
      "https://dummyjson.com/image/600x600/777777/ffffff?text=Dell+Front",
      "https://dummyjson.com/image/600x600/777777/ffffff?text=Dell+Side",
    ],
    proudct_tags: ["electronics", "laptop", "computer"],
  },
  {
    product_title: "JBL Flip 6",
    product_description:
      "Portable waterproof Bluetooth speaker with powerful stereo sound and deep bass.",
    product_price: "11999",
    product_discountPercentage: "15",
    product_rating: "4.4",
    product_brand: "JBL",
    product_thumbnail:
      "https://dummyjson.com/image/400x400/ff8800/ffffff?text=JBL+Speaker",
    product_images: [
      "https://dummyjson.com/image/600x600/ff8800/ffffff?text=JBL+Front",
      "https://dummyjson.com/image/600x600/ff8800/ffffff?text=JBL+Side",
    ],
    proudct_tags: ["electronics", "speaker", "audio"],
  },
  {
    product_title: "Logitech MX Master 3S",
    product_description:
      "Advanced wireless ergonomic mouse with customizable buttons and precise tracking.",
    product_price: "9995",
    product_discountPercentage: "10",
    product_rating: "4.8",
    product_brand: "Logitech",
    product_thumbnail:
      "https://dummyjson.com/image/400x400/444444/ffffff?text=Logitech+Mouse",
    product_images: [
      "https://dummyjson.com/image/600x600/444444/ffffff?text=Mouse+Front",
      "https://dummyjson.com/image/600x600/444444/ffffff?text=Mouse+Side",
    ],
    proudct_tags: ["electronics", "mouse", "computer-accessories"],
  },
];

async function main() {
  await prisma.products.createMany({
    data: products,
    skipDuplicates: true,
  });

  console.log("Successfully seeded 10 products!");
}

main()
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
