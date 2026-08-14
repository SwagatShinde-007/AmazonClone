const ROOM_DATA = [
    {
        id: 1,
        title: "Modern North Suite",
        price: 450,
        area: "North",
        match: 98,
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        title: "Comfortable West Room",
        price: 320,
        area: "West",
        match: 85,
        image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        title: "Sunny South Apartment",
        price: 500,
        area: "South",
        match: 76,
        image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80"
    }
];

function renderRooms() {
    const grid = document.getElementById('roomGrid');
    const filter = document.getElementById('searchInput').value.toLowerCase();
    
    grid.innerHTML = "";

    ROOM_DATA.forEach(room => {
        // Only show if the area matches search
        if (room.area.toLowerCase().includes(filter) || filter === "") {
            grid.innerHTML += `
                <div class="col-md-4">
                    <div class="card room-card shadow-sm h-100">
                        <div class="img-box">
                            <img src="${room.image}" alt="Room Image" onerror="this.src='https://via.placeholder.com/400x250?text=Image+Loading...'">
                        </div>
                        <div class="card-body">
                            <span class="badge badge-match mb-2">${room.match}% Compatibility</span>
                            <h5 class="fw-bold">${room.title}</h5>
                            <p class="text-muted mb-1">📍 ${room.area} Campus</p>
                            <div class="d-flex justify-content-between align-items-center mt-3">
                                <span class="fs-4 fw-bold text-primary">$${room.price}</span>
                                <button class="btn btn-outline-primary btn-sm rounded-pill" onclick="alert('Inquiry Sent!')">View Details</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }
    });
}

// Initial Call
window.onload = renderRooms;