// =======================
// --- LOGIN FEATURE ---
// =======================
document.body.innerHTML = `
  <div id="loginScreen" style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;background:#83f3d9;font-family:Poppins;">
    <h1 style="margin-bottom:20px;"> Muni University Portal Login</h1>
    <input type="email" id="loginEmail" placeholder="Enter your email" style="padding:10px;margin:5px;width:260px;border-radius:8px;border:1px solid #aaa;">
    <input type="password" id="loginPassword" placeholder="Enter password" style="padding:10px;margin:5px;width:260px;border-radius:8px;border:1px solid #aaa;">
    <button id="loginBtn" style="padding:10px 20px;margin-top:10px;background:#007b5e;color:white;border:none;border-radius:8px;cursor:pointer;">Next</button>
    <p id="loginError" style="color:red;margin-top:10px;display:none;">Invalid email or password.</p>
  </div>
  <div id="mainApp" style="display:none;">${document.body.innerHTML}</div>
`;

document.getElementById("loginBtn").addEventListener("click", () => {
  const email = document.getElementById("loginEmail").value.trim();
  const pass = document.getElementById("loginPassword").value.trim();

  if (email === "" || pass === "") {
    const error = document.getElementById("loginError");
    error.textContent = "Please enter both email and password.";
    error.style.display = "block";
    return;
  }

  localStorage.setItem("userEmail", email);
  document.getElementById("loginScreen").style.display = "none";
  document.getElementById("mainApp").style.display = "block";
});

// =======================
// --- CLUB DATA (MAIN ARRAY) ---
// =======================
const clubs = [
  {
    name: "Drama Club",
    category: "Arts",
    description: "Performing arts, acting, and theatre productions for creative students.",
    email: "drama@muni.ac.ug",
    image: "images/drama.jpg",
    announcements: ["New scriptwriting workshop this Friday!"],
    events: [
      { title: "Auditions for 'The Lion King'", date: "Nov 15, 2025", image: "images/drama_audition.jpg" },
      { title: "Stage Rehearsal at Main Hall", date: "Nov 25, 2025", image: "images/drama_rehearsal.jpg" }
    ]
  },
  {
    name: "ICT Club",
    category: "Technology",
    description: "Innovating with code, design, and digital tools to empower future developers.",
    email: "ictclub@muni.ac.ug",
    image: "images/ict.jpg",
    announcements: ["Sign up for the new coding bootcamp this month!"],
    events: [
      { title: "Web Development Workshop", date: "Dec 1, 2025", image: "images/ict_workshop.jpg" },
      { title: "Hackathon Challenge", date: "Dec 10, 2025", image: "images/ict_hackathon.jpg" }
    ]
  },
  {
    name: "Music & Dance Club",
    category: "Culture",
    description: "Celebrating music, rhythm, and creativity through performances and dance shows.",
    email: "musicclub@muni.ac.ug",
    image: "images/music.jpg",
    announcements: ["Dance auditions open for first years!"],
    events: [
      { title: "Dance Competition", date: "Nov 20, 2025", image: "images/dance_comp.jpg" },
      { title: "Live Music Night", date: "Dec 5, 2025", image: "images/music_night.jpg" }
    ]
  },
  {
    name: "Entrepreneurship Club",
    category: "Business",
    description: "Building innovative business ideas and nurturing student leadership.",
    email: "businessclub@muni.ac.ug",
    image: "images/business.jpg",
    announcements: ["Pitch practice every Wednesday at 5 PM!"],
    events: [
      { title: "Startup Pitch Day", date: "Nov 30, 2025", image: "images/pitch_day.jpg" },
      { title: "Leadership Talk", date: "Dec 8, 2025", image: "images/leadership_talk.jpg" }
    ]
  },
  {
    name: "Environmental Club",
    category: "Sustainability",
    description: "Promoting green living, tree planting, and eco-awareness across campus.",
    email: "enviroclub@muni.ac.ug",
    image: "images/environment.jpg",
    announcements: ["Volunteers needed for Clean Campus Campaign."],
    events: [
      { title: "Tree Planting Drive", date: "Nov 28, 2025", image: "images/tree_planting.jpg" },
      { title: "Clean Campus Campaign", date: "Dec 12, 2025", image: "images/clean_campus.jpg" }
    ]
  },
  {
    name: "Sports Club",
    category: "Recreation",
    description: "Engaging students in football, athletics, and other campus sports activities.",
    email: "sportsclub@muni.ac.ug",
    image: "images/sports.jpg",
    announcements: ["Training resumes on Monday!"],
    events: [
      { title: "Inter-Faculty Football Tournament", date: "Nov 18, 2025", image: "images/football_tournament.jpg" },
      { title: "Athletics Meet", date: "Dec 3, 2025", image: "images/athletics_meet.jpg" }
    ]
  }
];

// =======================
// --- LOCAL STORAGE HELPERS ---
// =======================
function getJoinRequests() {
  return JSON.parse(localStorage.getItem("joinRequests") || "[]");
}
function saveJoinRequests(requests) {
  localStorage.setItem("joinRequests", JSON.stringify(requests));
}

// --- MESSAGE STORAGE HELPERS ---
function getMessages() {
  return JSON.parse(localStorage.getItem("messages") || "[]");
}
function saveMessages(msgs) {
  localStorage.setItem("messages", JSON.stringify(msgs));
}

// =======================
// --- DOM REFERENCES ---
// =======================
const container = document.getElementById("clubsContainer");
const searchInput = document.getElementById("search");

const modal = document.getElementById("joinModal");
const messageModal = document.getElementById("messageModal");
const closeModal = document.getElementById("closeModal");
const closeMessageModal = document.getElementById("closeMessageModal");
const joinForm = document.getElementById("joinForm");
const messageForm = document.getElementById("messageForm");
const modalTitle = document.getElementById("modalTitle");
const messageClubName = document.getElementById("messageClubName");
const eventRSVPSelect = document.getElementById("eventRSVP");

let selectedClub = "";
let selectedEmail = "";

// =======================
// --- RENDERING FUNCTIONS ---
// =======================
function renderClubs(filter = "") {
  const joinRequests = getJoinRequests();
  const filtered = clubs.filter(c =>
    c.name.toLowerCase().includes(filter.toLowerCase()) ||
    c.category.toLowerCase().includes(filter.toLowerCase())
  );

  const fragment = document.createDocumentFragment();

  filtered.forEach(c => {
    const div = document.createElement("div");
    div.className = "club-card";

    const clubJoiners = joinRequests.filter(j => j.club === c.name);
    const latestJoiners = clubJoiners.slice(-3).map(j => `<li>${j.name}</li>`).join("") || "<li>No joiners yet</li>";

    const eventsHtml = c.events.map((e, index) => `
      <div class="event">
        <img src="${e.image}" alt="${e.title}" />
        <div class="event-details">
          <strong>${e.title}</strong><br><small>${e.date}</small>
          <button onclick="deleteEvent('${c.name}', ${index})">🗑️ Delete</button>
        </div>
      </div>
    `).join("");

    const announcementsHtml = c.announcements.map((a, index) => `
      <li>${a} <button onclick="deleteAnnouncement('${c.name}', ${index})">🗑️</button></li>
    `).join("");

    div.innerHTML = `
      <img src="${c.image}" alt="${c.name}" class="club-img" />
      <div class="club-head"><h3>${c.name}</h3><div class="club-meta">${c.category}</div></div>
      <p>${c.description}</p>

      <div class="announcements"><h4>Announcements:</h4><ul>${announcementsHtml}</ul></div>

      <div class="button-row">
        <button onclick="openJoinForm('${c.name}')">Join</button>
        <button onclick="withdrawFromClub('${c.name}')">Withdraw</button>
        <button onclick="openMessageForm('${c.name}', '${c.email}')">Message</button>
        <button onclick="viewMessages()">📩 View Messages</button>
      </div>

      <div class="events"><h4>Upcoming Events:</h4>${eventsHtml}</div>
      <div class="joiners"><h4>New Joiners:</h4><ul>${latestJoiners}</ul></div>
    `;

    fragment.appendChild(div);
  });

  container.innerHTML = "";
  container.appendChild(fragment);
  if (filtered.length === 0) container.innerHTML = `<div class="no-results">No clubs found.</div>`;
}

// =======================
// --- EVENT HANDLERS ---
// =======================
let searchTimer;
searchInput.addEventListener("input", e => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => renderClubs(e.target.value), 250);
});

function deleteEvent(clubName, eventIndex) {
  const club = clubs.find(c => c.name === clubName);
  if (!club) return;
  if (confirm(`Delete "${club.events[eventIndex].title}" from ${clubName}?`)) {
    club.events.splice(eventIndex, 1);
    renderClubs();
  }
}

function deleteAnnouncement(clubName, announceIndex) {
  const club = clubs.find(c => c.name === clubName);
  if (!club) return;
  if (confirm(`Delete this announcement from ${clubName}?`)) {
    club.announcements.splice(announceIndex, 1);
    renderClubs();
  }
}

// =======================
// --- MODALS ---
// =======================
function openJoinForm(clubName) {
  selectedClub = clubName;
  modalTitle.textContent = `Join ${clubName}`;
  modal.style.display = "flex";
}
closeModal.onclick = () => (modal.style.display = "none");

function openMessageForm(clubName, email) {
  selectedClub = clubName;
  selectedEmail = email;
  messageClubName.textContent = `Message ${clubName}`;
  messageModal.style.display = "flex";
}
closeMessageModal.onclick = () => (messageModal.style.display = "none");

// =======================
// --- VIEW MESSAGES ---
// =======================
function viewMessages() {
  const msgs = getMessages();
  if (msgs.length === 0) return alert("No messages sent yet.");

  let msgText = msgs.map((m, i) =>
    `${i + 1}. To: ${m.club}\nFrom: ${m.sender}\nMessage: ${m.message}\n[Delete ID: ${i}]`
  ).join("\n\n");

  const toDelete = prompt(`${msgText}\n\nEnter message ID to delete or leave blank to cancel:`);
  if (toDelete !== "" && toDelete !== null) {
    const index = parseInt(toDelete) - 1;
    if (!isNaN(index) && msgs[index]) {
      msgs.splice(index, 1);
      saveMessages(msgs);
      alert("Message deleted successfully!");
    }
  }
}

// =======================
// --- FORM SUBMISSIONS ---
// =======================
joinForm.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const studentNo = document.getElementById('studentNo').value;
  const email = document.getElementById('email').value;
  const reason = document.getElementById('reason').value;
  const eventRSVP = document.getElementById('eventRSVP').value;

  const stored = getJoinRequests();
  stored.push({ club: selectedClub, name, studentNo, email, reason, eventRSVP });
  saveJoinRequests(stored);

  alert(`✅ Join request sent to ${selectedClub}!`);
  joinForm.reset();
  modal.style.display = "none";
  renderClubs();
});

messageForm.addEventListener("submit", e => {
  e.preventDefault();
  const sender = document.getElementById('messageSender').value;
  const senderEmail = document.getElementById('messageEmail').value;
  const messageText = document.getElementById('messageText').value;

  const msgs = getMessages();
  msgs.push({ club: selectedClub, sender, senderEmail, message: messageText });
  saveMessages(msgs);

  alert(`📩 Message sent to ${selectedClub}!`);
  messageForm.reset();
  messageModal.style.display = "none";
});

// =======================
// --- INITIAL RENDER ---
// =======================
renderClubs();
