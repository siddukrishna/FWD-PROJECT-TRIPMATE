// Destinations Data
const popularPlaces = [
  {id:1,name:"Goa Beach",description:"Sunny beach for relaxation",image:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",guide:true},
  {id:2,name:"Himalayan Trek",description:"Adventure trekking in Himalayas",image:"https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=80",guide:true},
  {id:3,name:"Taj Mahal",description:"Iconic historical monument",image:"https://images.unsplash.com/photo-1534081333815-ae5019106622?auto=format&fit=crop&w=800&q=80",guide:false},
  {id:4,name:"Kerala Backwaters",description:"Serene backwaters for cruising",image:"https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=800&q=80",guide:true},
  {id:5,name:"Rajasthan Desert",description:"Camel rides and dunes",image:"https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=800&q=80",guide:false},
];

// Render Destinations
const grid = document.getElementById("placesGrid");
function renderDestinations(data){
  grid.innerHTML="";
  data.forEach(place=>{
    const card=document.createElement("div");
    card.className="card";
    card.style.backgroundImage=`url(${place.image})`;
    card.innerHTML=`<h3>${place.name}</h3><p>${place.description}</p>
      <p>Guide: ${place.guide ? "✔️ Available" : "❌ Not Available"}</p>
      ${place.guide ? '<button class="bookBtn">Book Guide</button>' : ''}`;
    grid.appendChild(card);

    if(place.guide){
      card.querySelector(".bookBtn").addEventListener("click", ()=>{
        alert(`You have booked a guide for ${place.name}!`);
      });
    }
  });
}
renderDestinations(popularPlaces);

// Search functionality
document.getElementById("searchBtn").addEventListener("click", ()=>{
  const query=document.getElementById("searchInput").value.toLowerCase();
  const filtered=popularPlaces.filter(p=>p.name.toLowerCase().includes(query));
  renderDestinations(filtered);
});

// Smooth scroll
document.querySelectorAll('.navbar a').forEach(link=>{
  link.addEventListener('click', e=>{
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({behavior:'smooth'});
  });
});

// Guide Form
document.getElementById("guideForm").addEventListener("submit", e=>{
  e.preventDefault();
  alert("Thank you for registering as a guide!");
  e.target.reset();
});

// Traveler Reviews
let travelerReviews=[
  {name:"Anjali", review:"TripMate helped me discover hidden gems in Kerala!"},
  {name:"Rahul", review:"The guide in Rajasthan made our desert safari unforgettable!"},
  {name:"Priya", review:"Loved the Himalayan trek experience."}
];
const reviewsGrid=document.getElementById("reviewsGrid");
function renderReviews(){
  reviewsGrid.innerHTML="";
  travelerReviews.forEach(r=>{
    const card=document.createElement("div");
    card.className="card";
    card.style.background="#4CAF50";
    card.innerHTML=`<h3>${r.name}</h3><p>${r.review}</p>`;
    reviewsGrid.appendChild(card);
  });
}
renderReviews();
document.getElementById("reviewForm").addEventListener("submit", e=>{
  e.preventDefault();
  const name=document.getElementById("reviewName").value;
  const review=document.getElementById("reviewText").value;
  travelerReviews.push({name, review});
  renderReviews();
  e.target.reset();
});

// Photo Upload
const pendingPhotos=document.getElementById("pendingPhotos");
const approvedPhotos=document.getElementById("approvedPhotos");
document.getElementById("photoForm").addEventListener("submit", e=>{
  e.preventDefault();
  const name=e.target[0].value;
  const place=e.target[1].value;
  const url=e.target[2].value;
  const card=document.createElement("div");
  card.className="card";
  card.style.backgroundImage=`url(${url})`;
  card.innerHTML=`<h3>${place}</h3><p>Uploaded by: ${name}</p>`;
  pendingPhotos.appendChild(card);
  e.target.reset();
  alert("Photo uploaded for approval!");
});

// Weather API
document.getElementById("weatherBtn").addEventListener("click", ()=>{
  const city=document.getElementById("cityInput").value;
  if(!city){ alert("Enter a city!"); return; }
  const apiKey="YOUR_OPENWEATHERMAP_API_KEY"; // Replace with your key
  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`)
    .then(res=>res.json())
    .then(data=>{
      document.getElementById("weatherResult").innerHTML=
        `<p>Weather in ${data.name}: ${data.weather[0].description}, Temp: ${data.main.temp}°C</p>`;
    }).catch(err=>{ alert("City not found!"); });
});
