// โหลดข้อมูลเมนู
async function loadMenuData() {
  const res = await fetch('data/menu.json');
  const data = await res.json();
  return data;
}

// แสดงหมวดทั้งหมด
function showAllMenu(menuData) {
  const content = document.getElementById('content');
  content.innerHTML = '<h2>All Menu</h2>';
  menuData.items.forEach(item => {
    content.innerHTML += `<p>${item.name} — ${item.category} — ${item.price}</p>`;
  });
}

// แสดงเมนูจากหมวดเดียว
function showMenuByCategory(menuData, categoryShortName) {
  const content = document.getElementById('content');
  content.innerHTML = `<h2>Menu: ${categoryShortName}</h2>`;
  const filtered = menuData.items.filter(item => item.category === categoryShortName);
  if (filtered.length === 0) {
    content.innerHTML += '<p>No items in this category.</p>';
  } else {
    filtered.forEach(item => {
      content.innerHTML += `<p>${item.name} — ${item.price}</p>`;
    });
  }
}

// เมื่อโหลดหน้า
document.addEventListener('DOMContentLoaded', async () => {
  const menuData = await loadMenuData();

  document.getElementById('tile-menu').addEventListener('click', () => {
    showAllMenu(menuData);
  });

  document.getElementById('tile-specials').addEventListener('click', () => {
    // เลือกหมวดแบบสุ่ม
    const categories = menuData.categories.map(c => c.short_name);
    const random = categories[Math.floor(Math.random() * categories.length)];
    showMenuByCategory(menuData, random);
  });

  document.getElementById('tile-map').addEventListener('click', () => {
    const content = document.getElementById('content');
    content.innerHTML = '<h2>Map</h2><p>(แทรกรูปแผนที่หรือ embed map ที่นี่)</p>';
  });
});
