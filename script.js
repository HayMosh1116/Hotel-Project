document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  if (!hamburger || !navLinks) {
    console.warn('Hamburger or navLinks not found');
    return;
  }

  // Toggle open/close
  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', String(open));
  });

  // Close when clicking a link or the Book button
  navLinks.querySelectorAll('a, .btn-primary').forEach(el => {
    el.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // Close when clicking outside
  document.addEventListener('click', (e) => {
    if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');

    }
  });
});
// Initialize Lucide icons
        lucide.createIcons();

        // Room data da
        const rooms = [
            {
                name: "Deluxe Ocean Suite",
                price: 299,
                capacity: 2,
                image: "deluxe.jpeg",
                amenities: ["Ocean View", "King Bed", "WiFi", "Mini Bar"],
                description: "Luxurious suite with breathtaking ocean views and premium amenities."
            },
            {
                id: 2,
                name: "Executive Business Room",
                price: 199,
                capacity: 2,
                image: "executive.jpeg",
                amenities: ["City View", "Queen Bed", "Desk", "Coffee Machine"],
                description: "Perfect for business travelers with modern amenities and workspace."
            },
            {
                id: 3,
                name: "Family Garden Villa",
                price: 399,
                capacity: 4,
                image: "family.jpeg",
                amenities: ["Garden View", "Two Bedrooms", "Kitchen", "Balcony"],
                description: "Spacious villa perfect for families with private garden access."
            }
        ];

        // Populate rooms
        function populateRooms() {
            const roomsGrid = document.getElementById('roomsGrid');
            roomsGrid.innerHTML = '';

            rooms.forEach(room => {
                const roomCard = document.createElement('div');
                roomCard.className = 'room-card';
                roomCard.innerHTML = `
                    <div style="position: relative;">
                        <img src="${room.image}" alt="${room.name}" class="room-image">
                        <div class="room-price">$${room.price}/night</div>
                    </div>
                    <div class="room-content">
                        <h3 class="room-title playfair">${room.name}</h3>
                        <p class="room-description">${room.description}</p>
                        <div class="amenities">
                            ${room.amenities.map(amenity => `<span class="amenity-tag">${amenity}</span>`).join('')}
                        </div>
                        <button class="btn-primary" onclick="bookRoom('${room.name}')">Book This Room</button>
                    </div>
                `;
                roomsGrid.appendChild(roomCard);
            });
        }

        // Smooth scrolling for navigation
        function scrollToSection(sectionId) {
            document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
        }

        // Modal functions
        function openBookingModal(roomName = '') {
            const modal = document.getElementById('bookingModal');
            modal.classList.add('active');
            
            if (roomName) {
                document.getElementById('roomType').value = roomName;
            }
            
            // Copy values from hero form if they exist
            const heroCheckIn = document.getElementById('heroCheckIn').value;
            const heroCheckOut = document.getElementById('heroCheckOut').value;
            const heroGuests = document.getElementById('heroGuests').value;
            
            if (heroCheckIn) document.getElementById('checkIn').value = heroCheckIn;
            if (heroCheckOut) document.getElementById('checkOut').value = heroCheckOut;
            if (heroGuests) document.getElementById('guests').value = heroGuests;
        }

        function closeBookingModal() {
            document.getElementById('bookingModal').classList.remove('active');
        }

        function bookRoom(roomName) {
            openBookingModal(roomName);
        }

        function checkAvailability() {
            openBookingModal();
        }

        // Form submissions
        function submitBooking(event) {
            event.preventDefault();
            
            const formData = {
                checkIn: document.getElementById('checkIn').value,
                checkOut: document.getElementById('checkOut').value,
                guests: document.getElementById('guests').value,
                roomType: document.getElementById('roomType').value,
                name: document.getElementById('guestName').value,
                email: document.getElementById('guestEmail').value,
                phone: document.getElementById('guestPhone').value
            };
            
            alert(`Booking confirmed for ${formData.name}!\nRoom: ${formData.roomType}\nCheck-in: ${formData.checkIn}\nCheck-out: ${formData.checkOut}\nGuests: ${formData.guests}\n\nConfirmation details will be sent to ${formData.email}`);
            
            closeBookingModal();
            event.target.reset();
        }

        function submitContactForm(event) {
            event.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            event.target.reset();
        }

        // Close modal when clicking outside
        document.getElementById('bookingModal').addEventListener('click', function(event) {
            if (event.target === this) {
                closeBookingModal();
            }
        });

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function() {
            populateRooms();
            lucide.createIcons();
        });

        // Navigation click handlers
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });