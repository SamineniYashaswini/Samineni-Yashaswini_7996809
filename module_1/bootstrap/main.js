// 1. BASIC SETUP
console.log("Welcome to the Community Portal");

window.onload = () => {
    alert("Page fully loaded!");
};

// 2. DATA TYPES & OPERATORS
const eventName = "Music Fest";
const eventDate = "2026-06-10";
let availableSeats = 5;

const eventInfo = `${eventName} is happening on ${eventDate}`;
console.log(eventInfo);

// 5. OBJECTS & PROTOTYPES
class Event {
    constructor(name, date, category, location, seats) {
        this.name = name;
        this.date = new Date(date);
        this.category = category;
        this.location = location;
        this.seats = seats;
    }
}

// Prototype method
Event.prototype.checkAvailability = function () {
    return this.seats > 0;
};

// 6. ARRAY METHODS
let events = [
    new Event("Music Fest", "2026-06-10", "music", "park", 5),
    new Event("Food Carnival", "2026-06-15", "food", "hall", 0),
    new Event("Art Expo", "2025-01-01", "art", "gallery", 10)
];

// Add new event
events.push(new Event("Dance Show", "2026-07-01", "music", "stage", 20));

// Filter music events
const musicEvents = events.filter(e => e.category === "music");
console.log(musicEvents);

// Map display
const eventTitles = events.map(e => `Workshop on ${e.name}`);
console.log(eventTitles);

// 3. CONDITIONALS + LOOPS
function getValidEvents() {
    const today = new Date();

    return events.filter(event => {
        return event.date > today && event.checkAvailability();
    });
}

// 4. FUNCTIONS & CLOSURES
function addEvent(event) {
    events.push(event);
}

function registerUser(eventName) {
    try {
        const event = events.find(e => e.name === eventName);

        if (!event) throw "Event not found!";
        if (event.seats <= 0) throw "No seats available!";

        event.seats--;
        console.log("Registered successfully!");

        renderEvents();

    } catch (error) {
        console.error(error);
    }
}

// Closure for category tracking
function registrationTracker(category) {
    let count = 0;

    return function () {
        count++;
        console.log(`${category} registrations: ${count}`);
    };
}

const musicTracker = registrationTracker("Music");

// Higher-order function
function filterEventsByCategory(category, callback) {
    const filtered = events.filter(e => e.category === category);
    callback(filtered);
}

// 7. DOM MANIPULATION
const container = document.querySelector(".events");

function renderEvents(eventList = getValidEvents()) {
    container.innerHTML = "";

    eventList.forEach(event => {
        const card = document.createElement("div");
        card.className = "eventCard";

        card.innerHTML = `
            <h3>${event.name}</h3>
            <p>${event.category} | ${event.location}</p>
            <p>Seats: ${event.seats}</p>
            <button onclick="handleRegister('${event.name}')">Register</button>
        `;

        container.appendChild(card);
    });
}

// 8. EVENT HANDLING
function handleRegister(name) {
    registerUser(name);
    musicTracker();
}

// Filter dropdown
document.addEventListener("change", (e) => {
    if (e.target.id === "categoryFilter") {
        filterEventsByCategory(e.target.value, renderEvents);
    }
});

// Search
document.addEventListener("keydown", (e) => {
    const searchInput = document.getElementById("search");

    if (searchInput && e.key === "Enter") {
        const value = searchInput.value.toLowerCase();

        const result = events.filter(e =>
            e.name.toLowerCase().includes(value)
        );

        renderEvents(result);
    }
});

// 9. ASYNC JS (FETCH MOCK DATA)
function fetchEvents() {
    console.log("Loading events...");

    return fetch("https://jsonplaceholder.typicode.com/posts")
        .then(res => res.json())
        .then(data => {
            console.log("Fetched data", data);
        })
        .catch(err => console.error(err));
}

// Async/Await version
async function loadEvents() {
    try {
        console.log("Loading...");
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        const data = await res.json();
        console.log(data);
    } catch (err) {
        console.error(err);
    }
}

// 10. MODERN JS FEATURES
function cloneEvents() {
    const cloned = [...events];
    console.log(cloned);
}

// Destructuring example
function showEventDetails(event) {
    const { name, category } = event;
    console.log(name, category);
}

// 11. FORM HANDLING
const form = document.querySelector("form");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = form.elements[0].value;
    const email = form.elements[1].value;

    if (!name || !email) {
        alert("All fields required!");
        return;
    }

    console.log("Form Submitted:", name, email);

    sendData({ name, email });
});

// 12. FETCH POST (AJAX)
function sendData(user) {
    setTimeout(() => {
        fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            body: JSON.stringify(user),
            headers: {
                "Content-type": "application/json"
            }
        })
            .then(res => res.json())
            .then(data => {
                alert("Registration successful!");
                console.log(data);
            })
            .catch(() => alert("Failed!"));
    }, 1000);
}

// 13. DEBUGGING
function debugExample() {
    console.log("Debugging started");

    let test = 10;
    debugger; // breakpoint
    test++;

    console.log(test);
}

// 14. jQuery (OPTIONAL)
$(document).ready(function () {
    $("#registerBtn").click(function () {
        $(".eventCard").fadeOut().fadeIn();
    });
});

// Initial render
renderEvents();