const API_URL = "/events";

// Fetch and display events
async function fetchEvents() {
    try {
        const res = await fetch(API_URL);
        const events = await res.json();
        const eventList = document.getElementById("event-list");
        eventList.innerHTML = "";

        if (events.length === 0) {
            eventList.innerHTML = "<p class='text-center'>No upcoming events</p>";
            return;
        }

        events.forEach(event => {
            const card = document.createElement("div");
            card.className = "col-md-4 mb-3";
            card.innerHTML = `
                <div class="card h-100">
                    <div class="card-body">
                        <h5 class="card-title">${event.title}</h5>
                        <p class="card-text">
                            Date: ${event.date}<br>
                            Venue: ${event.venue}<br>
                            ${event.description}
                        </p>
                        <button class="btn btn-danger btn-sm" onclick="deleteEvent(${event.id})">Delete</button>
                    </div>
                </div>
            `;
            eventList.appendChild(card);
        });
    } catch (err) {
        console.error(err);
    }
}

// Add event
document.getElementById("event-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = document.getElementById("title").value;
    const date = document.getElementById("date").value;
    const venue = document.getElementById("venue").value;
    const description = document.getElementById("description").value;

    await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, date, venue, description })
    });

    document.getElementById("event-form").reset();
    fetchEvents();
});

// Delete event
async function deleteEvent(id) {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchEvents();
}

// Initial load
window.addEventListener("DOMContentLoaded", fetchEvents);
