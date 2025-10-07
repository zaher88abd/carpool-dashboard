// Open new trip modal
function openNewTripModal() {
    const modal = document.getElementById('newTripModal');
    const overlay = document.getElementById('modalOverlay');

    modal.classList.add('active');
    overlay.classList.add('active');

    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';

    // Set default date to today
    const dateInput = document.getElementById('tripDate');
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;
    dateInput.min = today; // Prevent selecting past dates
}

// Close new trip modal
function closeNewTripModal() {
    const modal = document.getElementById('newTripModal');
    const overlay = document.getElementById('modalOverlay');

    modal.classList.remove('active');
    overlay.classList.remove('active');

    // Restore body scroll
    document.body.style.overflow = '';

    // Reset form
    const form = document.getElementById('newTripForm');
    form.reset();
}

// Handle form submission
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('newTripForm');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form data
            const formData = new FormData(form);
            const tripData = {
                driver: {
                    name: formData.get('driverName'),
                    phone: formData.get('driverPhone'),
                    initials: getInitials(formData.get('driverName'))
                },
                vehicle: formData.get('vehicleType'),
                totalSeats: parseInt(formData.get('totalSeats')),
                date: formData.get('tripDate'),
                time: formData.get('tripTime'),
                pickup: formData.get('pickupLocation'),
                dropoff: formData.get('dropoffLocation'),
                notes: formData.get('tripNotes'),
                status: 'upcoming',
                passengers: 0
            };

            // Format date for display
            const dateObj = new Date(tripData.date);
            const formattedDate = dateObj.toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            });

            // Format time for display
            const [hours, minutes] = tripData.time.split(':');
            const timeObj = new Date();
            timeObj.setHours(parseInt(hours), parseInt(minutes));
            const formattedTime = timeObj.toLocaleTimeString('en-US', {
                hour: 'numeric',
                minute: '2-digit',
                hour12: true
            });

            // Get short location names (first part before comma)
            const pickupShort = tripData.pickup.split(',')[0].trim();
            const dropoffShort = tripData.dropoff.split(',')[0].trim();

            // Create new trip card
            const tripCard = createTripCard(
                tripData.driver,
                formattedDate,
                formattedTime,
                tripData.passengers,
                tripData.totalSeats,
                pickupShort,
                dropoffShort,
                tripData.status
            );

            // Add to trips list (prepend to show at top)
            const tripsList = document.querySelector('.trips-list');
            tripsList.insertBefore(tripCard, tripsList.firstChild);

            // Show success message
            showSuccessMessage('Trip created successfully!');

            // Close modal
            closeNewTripModal();

            // Smooth scroll to the new trip
            setTimeout(() => {
                tripCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
                tripCard.style.animation = 'highlight 2s ease-in-out';
            }, 300);

            // Log trip data (in real app, this would be sent to backend)
            console.log('New trip created:', tripData);
        });
    }

    // Close modal on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const modal = document.getElementById('newTripModal');
            if (modal && modal.classList.contains('active')) {
                closeNewTripModal();
            }
        }
    });
});

// Create trip card element
function createTripCard(driver, date, time, passengers, totalSeats, pickup, dropoff, status) {
    const card = document.createElement('a');
    card.href = '#';
    card.className = 'trip-card';
    card.style.animation = 'slideIn 0.3s ease-out';

    // Determine status class
    const statusClass = `status-${status}`;
    const statusText = status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ');

    card.innerHTML = `
        <div class="trip-card-header">
            <div class="driver-info">
                <div class="driver-avatar">${escapeHtml(driver.initials)}</div>
                <div class="driver-details">
                    <h3 class="driver-name">${escapeHtml(driver.name)}</h3>
                    <span class="driver-status">Active Driver</span>
                </div>
            </div>
            <span class="trip-status ${statusClass}">${statusText}</span>
        </div>
        <div class="trip-card-body">
            <div class="trip-info">
                <div class="info-item">
                    <span class="icon">📅</span>
                    <span class="info-text">${escapeHtml(date)}</span>
                </div>
                <div class="info-item">
                    <span class="icon">🕐</span>
                    <span class="info-text">${escapeHtml(time)}</span>
                </div>
                <div class="info-item">
                    <span class="icon">👥</span>
                    <span class="info-text">${passengers} / ${totalSeats} Passengers</span>
                </div>
            </div>
            <div class="trip-route">
                <span class="route-from">${escapeHtml(pickup)}</span>
                <span class="route-arrow">→</span>
                <span class="route-to">${escapeHtml(dropoff)}</span>
            </div>
        </div>
    `;

    return card;
}

// Get initials from name
function getInitials(name) {
    return name
        .split(' ')
        .map(word => word.charAt(0).toUpperCase())
        .join('')
        .substring(0, 2);
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Show success message
function showSuccessMessage(message) {
    // Create success message element
    const successMsg = document.createElement('div');
    successMsg.className = 'success-message';
    successMsg.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
        </svg>
        <span>${escapeHtml(message)}</span>
    `;

    document.body.appendChild(successMsg);

    // Trigger animation
    setTimeout(() => {
        successMsg.classList.add('show');
    }, 10);

    // Remove after 3 seconds
    setTimeout(() => {
        successMsg.classList.remove('show');
        setTimeout(() => {
            successMsg.remove();
        }, 300);
    }, 3000);
}

// Add animations to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes highlight {
        0%, 100% {
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }
        50% {
            box-shadow: 0 10px 25px -5px rgba(37, 99, 235, 0.4);
        }
    }

    .success-message {
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #10b981;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        display: flex;
        align-items: center;
        gap: 0.75rem;
        z-index: 9999;
        opacity: 0;
        transform: translateX(400px);
        transition: all 0.3s ease-out;
        font-weight: 500;
    }

    .success-message.show {
        opacity: 1;
        transform: translateX(0);
    }

    .success-message svg {
        flex-shrink: 0;
    }
`;
document.head.appendChild(style);
