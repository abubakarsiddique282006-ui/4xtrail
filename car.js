document.addEventListener("DOMContentLoaded", () => {
  /* =========================
     MOBILE MENU
  ========================== */
  const menuToggle = document.getElementById("menuToggle");
  const menuClose = document.getElementById("menuClose");
  const mobileMenu = document.getElementById("mobileMenu");

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      mobileMenu.classList.add("open");
    });
  }

  if (menuClose && mobileMenu) {
    menuClose.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
    });
  }

  document.querySelectorAll(".mobile-menu a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu?.classList.remove("open");
    });
  });

  /* =========================
     ALL CAR DATA
  ========================== */
const cars = {
  "Mercedes-1": {
    showroom: {
      make: "Mercedes",
      status: "SOLD",
      title: "Mercedes-Benz C Class",
      price: "£60,000",
      image: "img/All-The-Cars/Mercedes-Benz C Class/Cover-image.jpg",
      alt: "Mercedes-Benz C Class"
    },
    vehicle: {
      availability: "Sold",
      name: "Mercedes-Benz C Class",
      subtitle: "4.0 C63 V8 BiTurbo AMG S Night Edition Prem Plus (Premium Plus) SpdS MCT Euro 6 (s/s) 2dr",
      price: "£60,000",
      registered: "2024",
      transmission: "AUTOMATIC",
      mileage: "3,000 MILES",
      fuelType: "PETROL",
      carType: "Coupe",
      engineSizeShort: "4.0L",
      colour: "BLACK",
      doors: "2",
      description:
        "The Mercedes-Benz C Class combines luxury, comfort and strong road presence in one premium SUV. It delivers refined styling, a high-quality interior and confident performance for everyday use and long-distance travel.",
      features: [
        "All-wheel drive",
        "Adaptive LED headlights",
        "Panoramic sunroof",
        "Luxury leather interior"
      ],
      specs: {
        zeroToSixty: "5.1 sec",
        topSpeed: "155 mph",
        maxPower: "518 hp",
        maxTorque: "625 Nm",
        engineSize: "4.4L V8",
        aspiration: "Supercharged",
        valveGear: "DOHC",
        cylinders: "8",
        cylArrangement: "V",
        drive: "AWD",
        gears: "8-speed automatic"
      },
      images: [
        "img/All-The-Cars/Mercedes-Benz C Class/1.jpg",
        "img/All-The-Cars/Mercedes-Benz C Class/2.jpg",
        "img/All-The-Cars/Mercedes-Benz C Class/3.jpg",
        "img/All-The-Cars/Mercedes-Benz C Class/4.jpg",
        "img/All-The-Cars/Mercedes-Benz C Class/5.jpg",
        "img/All-The-Cars/Mercedes-Benz C Class/6.jpg",
        "img/All-The-Cars/Mercedes-Benz C Class/7.jpg",
        "img/All-The-Cars/Mercedes-Benz C Class/8.jpg",
        "img/All-The-Cars/Mercedes-Benz C Class/9.jpg",
        "img/All-The-Cars/Mercedes-Benz C Class/10.jpg",
        "img/All-The-Cars/Mercedes-Benz C Class/11.jpg"
      ]
    }
  },

  "Toyota-1": {
    showroom: {
      make: "Toyota", // This make is for Filter
      status: "SOLD",
      title: "Toyota Supra",
      price: "£40,000",
      image: "img/All-The-Cars/Toyota Supra/Cover-image.jpg",
      alt: "Toyota Supra"
    },
    vehicle: {
      availability: "Sold",
      name: "Toyota Supra",
      subtitle: "2.0T GR Pro Auto Euro 6 (s/s) 3dr",
      price: "£40,000",
      registered: "2022",
      transmission: "Automatic",
      mileage: "8,000",
      fuelType: "Petrol",
      carType: "Coupe",
      engineSizeShort: "2.0L",
      colour: "Black",
      doors: "3",
      description: "This 2022 Toyota Supra T GR Pro is a standout example, boasting an exceptionally low mileage of just 8,000 miles, a testament to its careful single ownership",
      features: [
        "Digital Speedometer",
        "Drive Mode Selector",
        "Rear-View Camera Display",
        "Road Sign Assist",
        "TPMS - Tyre Pressure Monitoring System",
        "Voice Recognition"
      ],
      specs: {
        zeroToSixty: "5.2 sec",
        topSpeed: "155 mph",
        maxPower: "254 BHP",
        maxTorque: " 400NM",
        engineSize: "2.0L",
        aspiration: "",
        valveGear: "N/A",
        cylinders: "4",
        cylArrangement: "N/A",
        drive: "N/A",
        gears: "Automatic"
      },
      images: [
        "img/All-The-Cars/Toyota Supra/1.jpg",
        "img/All-The-Cars/Toyota Supra/2.jpg",
        "img/All-The-Cars/Toyota Supra/3.jpg",
        "img/All-The-Cars/Toyota Supra/4.jpg",
        "img/All-The-Cars/Toyota Supra/5.jpg",
        "img/All-The-Cars/Toyota Supra/6.jpg",
        "img/All-The-Cars/Toyota Supra/7.jpg",
        "img/All-The-Cars/Toyota Supra/8.jpg",
        "img/All-The-Cars/Toyota Supra/9.jpg",
        "img/All-The-Cars/Toyota Supra/10.jpg",
        "img/All-The-Cars/Toyota Supra/11.jpg",
        "img/All-The-Cars/Toyota Supra/12.jpg",
        "img/All-The-Cars/Toyota Supra/13.jpg",
        "img/All-The-Cars/Toyota Supra/14.jpg",
        "img/All-The-Cars/Toyota Supra/15.jpg",
        "img/All-The-Cars/Toyota Supra/16.jpg",
        "img/All-The-Cars/Toyota Supra/17.jpg",
        "img/All-The-Cars/Toyota Supra/18.jpg",
        "img/All-The-Cars/Toyota Supra/19.jpg",
        "img/All-The-Cars/Toyota Supra/20.jpg",
        "img/All-The-Cars/Toyota Supra/21.jpg",
        "img/All-The-Cars/Toyota Supra/22.jpg"
      ]
    }
  },

   "Toyota-2": {
    showroom: {
      make: "Toyota", // This make is for Filter
      status: "SOLD",
      title: "Toyota Yaris",
      price: "£18,000",
      image: "img/All-The-Cars/Toyota Yaris/Cover-image.jpg",
      alt: "Toyota Yaris"
    },
    vehicle: {
      availability: "Sold",
      name: "Toyota Yaris",
      subtitle: "1.5 VVT-h Design E-CVT Euro 6 (s/s) 5dr",
      price: "£18,000",
      mileage: "14,000",
      registered: "2023",
      fuelType: "Petrol Hybrid",
      carType: "Hatchback",
      engineSizeShort: "1.5L",
      transmission: "Automatic",
      doors: "5",
      colour: "White",
      description: "This 2023 Toyota Yaris VVT-h Design is a remarkable find, boasting exceptionally low mileage for its age at just 14,000 miles and having had only one owner.",
      features: [
        "16in Alloy Wheels - Machined Face",
        "Acoustic Windscreen Glass",
        "Body Coloured Door Mirrors",
        "Electric and Heated Door Mirrors",
        "Front Power Windows with Anti-Jam Function",
        "Pure White solid exterior"
      ],
      specs: {
        zeroToSixty: "9.7 sec",
        topSpeed: "109 mph",
        maxPower: "114 BHP",
        maxTorque: " 121NM",
        engineSize: "1.5L",
        aspiration: "",
        valveGear: "N/A",
        cylinders: "3",
        cylArrangement: "N/A",
        drive: "N/A",
        gears: "Automatic"
      },
      images: [
        "img/All-The-Cars/Toyota Yaris/cover-image.jpg",
        "img/All-The-Cars/Toyota Yaris/2.jpg",
        "img/All-The-Cars/Toyota Yaris/3.jpg",
        "img/All-The-Cars/Toyota Yaris/4.jpg",
        "img/All-The-Cars/Toyota Yaris/5.jpg",
        "img/All-The-Cars/Toyota Yaris/6.jpg",
        "img/All-The-Cars/Toyota Yaris/7.jpg",
        "img/All-The-Cars/Toyota Yaris/8.jpg",
        "img/All-The-Cars/Toyota Yaris/9.jpg",
        "img/All-The-Cars/Toyota Yaris/10.jpg",
        "img/All-The-Cars/Toyota Yaris/11.jpg",
        "img/All-The-Cars/Toyota Yaris/12.jpg",
        "img/All-The-Cars/Toyota Yaris/13.jpg",
        "img/All-The-Cars/Toyota Yaris/14.jpg",
        "img/All-The-Cars/Toyota Yaris/15.jpg",
        "img/All-The-Cars/Toyota Yaris/16.jpg",
        "img/All-The-Cars/Toyota Yaris/17.jpg",
      ]
    }
  }
};

  

  /////////////////////////////////*DONT TOUCH THE CODE BELOW//////////////////////////////////////////////////////////

  /* =========================
     HELPERS
  ========================== */
  function formatMake(make) {
    if (make === "RollRoyce") return "Rolls-Royce";
    return make;
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value ?? "";
  }

  /* =========================
     SHOWROOM PAGE
  ========================== */
  const showroomGrid = document.getElementById("showroomGrid");
  const filter = document.getElementById("carFilter");

  function createCarCard(slug, car) {
    return `
      <article class="showroom-car-card card" data-name="${car.showroom.make}">
        <div class="showroom-car-image">
          <img src="${car.showroom.image}" alt="${car.showroom.alt}">
          <span class="showroom-year">${car.showroom.status}</span>
        </div>
        <div class="showroom-car-body">
          <span class="showroom-make">${formatMake(car.showroom.make)}</span>
          <h3 class="car-name">${car.showroom.title}</h3>
          <p class="showroom-price">${car.showroom.price}</p>
          <a href="cardetail.html?car=${slug}" class="showroom-car-btn">View Details</a>
        </div>
      </article>
    `;
  }

  function renderCars(selectedMake = "all") {
    if (!showroomGrid) return;

    let output = "";

    Object.entries(cars).forEach(([slug, car]) => {
      const matches = selectedMake === "all" || car.showroom.make === selectedMake;
      if (matches) {
        output += createCarCard(slug, car);
      }
    });

    showroomGrid.innerHTML =
      output ||
      `
      <div class="showroom-empty-state">
        <h3>No vehicles found</h3>
        <p>Please try another make or contact us for current availability.</p>
      </div>
    `;
  }

  if (showroomGrid) {
    renderCars();

    if (filter) {
      filter.addEventListener("change", () => {
        renderCars(filter.value);
      });
    }
  }

  /* =========================
     CAR DETAIL PAGE
  ========================== */
  const params = new URLSearchParams(window.location.search);
  const carSlug = params.get("car");
  const selectedCar = cars[carSlug];

  function populateVehicleDetails(car) {
    if (!car || !car.vehicle) return;

    setText("car-name", car.vehicle.name);
    setText("car-title", car.vehicle.name);
    setText("car-availability", car.vehicle.availability);
    setText("car-subtitle", car.vehicle.subtitle);
    setText("price", car.vehicle.price);
    setText("registered", car.vehicle.registered);
    setText("transmission", car.vehicle.transmission);
    setText("mileage", car.vehicle.mileage);
    setText("fuel-type", car.vehicle.fuelType);
    setText("car-type", car.vehicle.carType);
    setText("engine-size", car.vehicle.engineSizeShort);
    setText("colour", car.vehicle.colour);
    setText("doors", car.vehicle.doors);
    setText("vehicle-describe", car.vehicle.description);

    if (Array.isArray(car.vehicle.features)) {
      car.vehicle.features.forEach((feature, index) => {
        setText(`feature-0${index + 1}`, feature);
      });
    }

    const specMap = {
      zeroToSixty: "zeroToSixty",
      topSpeed: "topSpeed",
      maxPower: "maxPower",
      maxTorque: "maxTorque",
      engineSize: "engineSize",
      aspiration: "aspiration",
      valveGear: "valveGear",
      cylinders: "cylinders",
      cylArrangement: "cylArrangement",
      drive: "drive",
      gears: "gears"
    };

    Object.entries(specMap).forEach(([key, id]) => {
      setText(id, car.vehicle.specs?.[key] || "—");
    });

    for (let i = 1; i <= 50; i++) {
  const id = `car-image${String(i).padStart(2, "0")}`;
  const img = document.getElementById(id);

  if (img) {
    img.src = car.vehicle.images[i - 1] || "";
  }
}
  }

 function initVehicleSlider() {
  const slider = document.querySelector(".slider");
  const track = document.querySelector(".slider-track");
  const nextBtn = document.querySelector(".next");
  const prevBtn = document.querySelector(".prev");

  if (!slider || !track) return;

  track.querySelectorAll("img").forEach((img) => {
    if (!img.getAttribute("src") || img.getAttribute("src").trim() === "") {
      img.remove();
    }
  });

  const slides = Array.from(track.querySelectorAll("img"));
  const slideCount = slides.length;

  let index = 0;
  let startX = 0;
  let isDragging = false;
  const threshold = 50;

  if (slideCount <= 1) {
    if (nextBtn) nextBtn.style.display = "none";
    if (prevBtn) prevBtn.style.display = "none";
  }

  function updateSlide() {
    const width = slider.offsetWidth;
    track.style.transform = `translateX(-${index * width}px)`;
  }

  function nextSlide() {
    if (slideCount <= 1) return;
    index = (index + 1) % slideCount;
    updateSlide();
  }

  function prevSlide() {
    if (slideCount <= 1) return;
    index = (index - 1 + slideCount) % slideCount;
    updateSlide();
  }

  function handleSwipe(diff) {
    if (Math.abs(diff) < threshold) return;
    diff < 0 ? nextSlide() : prevSlide();
  }

  nextBtn?.addEventListener("click", nextSlide);
  prevBtn?.addEventListener("click", prevSlide);

  track.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
  });

  track.addEventListener("touchend", (e) => {
    handleSwipe(e.changedTouches[0].clientX - startX);
  });

  track.addEventListener("mousedown", (e) => {
    isDragging = true;
    startX = e.clientX;
  });

  track.addEventListener("mouseup", (e) => {
    if (!isDragging) return;
    isDragging = false;
    handleSwipe(e.clientX - startX);
  });

  window.addEventListener("resize", updateSlide);

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.querySelector(".lightbox-close");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  let lightboxIndex = 0;

  function openLightbox(i) {
    if (!lightbox || !lightboxImg || slideCount === 0) return;
    lightboxIndex = i;
    lightboxImg.src = slides[lightboxIndex].src;
    lightboxImg.alt = slides[lightboxIndex].alt || "";
    lightbox.style.display = "flex";
  }

  function showPrevLightboxImage() {
    if (slideCount <= 1) return;
    lightboxIndex = (lightboxIndex - 1 + slideCount) % slideCount;
    lightboxImg.src = slides[lightboxIndex].src;
    lightboxImg.alt = slides[lightboxIndex].alt || "";
  }

  function showNextLightboxImage() {
    if (slideCount <= 1) return;
    lightboxIndex = (lightboxIndex + 1) % slideCount;
    lightboxImg.src = slides[lightboxIndex].src;
    lightboxImg.alt = slides[lightboxIndex].alt || "";
  }

  slides.forEach((img, i) => {
    img.addEventListener("click", () => {
      openLightbox(i);
    });
  });

  lightboxClose?.addEventListener("click", () => {
    if (lightbox) lightbox.style.display = "none";
  });

  lightboxPrev?.addEventListener("click", (e) => {
    e.stopPropagation();
    showPrevLightboxImage();
  });

  lightboxNext?.addEventListener("click", (e) => {
    e.stopPropagation();
    showNextLightboxImage();
  });

  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      lightbox.style.display = "none";
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox || lightbox.style.display !== "flex") return;

    if (e.key === "Escape") {
      lightbox.style.display = "none";
    }

    if (e.key === "ArrowLeft") {
      showPrevLightboxImage();
    }

    if (e.key === "ArrowRight") {
      showNextLightboxImage();
    }
  });

  updateSlide();
}

  if (carSlug && selectedCar) {
    populateVehicleDetails(selectedCar);
    initVehicleSlider();
  }

  /* =========================
     OPENING TIMES HIGHLIGHT
  ========================== */
  const openingItems = document.querySelectorAll(".opening-times li");
  if (openingItems.length) {
    const days = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ];
    const today = days[new Date().getDay()];

    openingItems.forEach((item) => {
      item.classList.remove("highlight");
      const dayName = item.querySelector("span:first-child")?.textContent.trim();
      if (dayName === today) {
        item.classList.add("highlight");
      }
    });
  }
});



const reveals = document.querySelectorAll(
".scroll-reveal, .reveal-right, .reveal-left, .reveal-top"
);

const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){

            entry.target.classList.add("show");

            if(entry.target.classList.contains("reveal-right")){
                entry.target.classList.add("show-right");
            }

            if(entry.target.classList.contains("reveal-left")){
                entry.target.classList.add("show-left");
            }

            if(entry.target.classList.contains("reveal-top")){
                entry.target.classList.add("show-top");
            }

        }
    });
},{
    threshold:0.15
});

reveals.forEach(el=>{
    observer.observe(el);
});








/*reviews*/
const track = document.getElementById("reviewsTrack")


// Duplicate cards for infinite scroll
function duplicateReviews(){

const cards = Array.from(track.children)

cards.forEach(card=>{

const clone = card.cloneNode(true)

track.appendChild(clone)

})

}

duplicateReviews()



// Image modal system

const modal = document.getElementById("modal")

const modalImg = document.getElementById("modalImg")

const closeBtn = document.getElementById("closeBtn")


function activateImageClicks(){

document.querySelectorAll(".review-images img").forEach(img=>{

img.addEventListener("click",()=>{

modal.classList.add("active")

modalImg.src=img.src

})

})

}

activateImageClicks()



// Close modal

closeBtn.onclick=()=>{

modal.classList.remove("active")

}


modal.onclick=(e)=>{

if(e.target===modal){

modal.classList.remove("active")

}

}

const barObserver = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const fill = entry.target.querySelector(".rating-fill")

fill.style.width = fill.dataset.width

}

})

},{threshold:.7})

barObserver.observe(document.querySelector(".overall-rating"))