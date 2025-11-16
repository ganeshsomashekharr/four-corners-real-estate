async function loadProperties() {
  const res = await fetch("http://localhost:5000/api/properties");
  const properties = await res.json();
  renderProperties(properties);
}

function renderProperties(properties) {
  const container = document.getElementById("properties-list");
  container.innerHTML = "";

  properties.forEach(p => {
    const box = document.createElement("div");
    box.className = "box";

    // FALLBACKS because your backend doesn't provide these fields
    const imageUrl = p.image_url || "images/building1.png";
    const size     = p.size || "3,000";       // placeholder
    const year     = p.year_built || "2018";  // placeholder

    box.innerHTML = `
      <img src="${imageUrl}" alt="">
      <h3>$${p.price} Per Month</h3>
      <div class="content">
        <div class="text">
          <h3>${p.title}</h3>
          <p>${p.city}</p>
        </div>
        <div class="icon">
          <i class='bx bx-grid'><span>${size} SF</span></i>
          <i class='bx bx-time'><span>${year}</span></i>
        </div>
      </div>
    `;

    container.appendChild(box);
  });
}

loadProperties();
