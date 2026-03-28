// modal.js

export function openPropertyModal(property) {
  const modal = document.getElementById("property-modal");
  const content = document.getElementById("modal-content");

  content.innerHTML = `
    <div class="modal-body">

      <!-- IMAGE SLIDER -->
      <div class="modal-slider">
        ${[property.image, property.image, property.image].map(img => `
          <img src="${img}" class="slide-img">
        `).join("")}
      </div>

      <!-- DETAILS -->
      <div class="modal-details">
        <h2>${property.title}</h2>
        <p><i class="fa-solid fa-location-dot"></i> ${property.location}</p>

        <div class="modal-tags">
          <span>${property.type}</span>
          <span>${property.for}</span>
        </div>

        <h3 class="price">${property.price_display}</h3>

        <p class="desc">
          Premium property located in ${property.location}. Designed with modern architecture and high-end amenities.
        </p>

        <!-- AMENITIES -->
        <div class="amenities">
          <h4>Amenities</h4>
          <ul>
            <li><i class="fa-solid fa-water-ladder"></i> Swimming Pool</li>
            <li><i class="fa-solid fa-dumbbell"></i> Gym</li>
            <li><i class="fa-solid fa-square-parking"></i> Parking</li>
            <li><i class="fa-solid fa-shield-halved"></i> Security</li>
          </ul>
        </div>

      </div>
    </div>
  `;

  modal.classList.add("show");
}

export function closeModal() {
  document.getElementById("property-modal").classList.remove("show");
}