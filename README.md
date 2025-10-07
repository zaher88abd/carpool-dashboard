# CarPool Dashboard

A modern, responsive web application for managing carpool trips, drivers, and passengers. Built with HTML, CSS, and vanilla JavaScript.

## Features

### Trip Management
- **View Trips**: Browse all upcoming, in-progress, and completed trips
- **Create New Trip**: Easy-to-use modal form for creating new trips
- **Trip Details**: View comprehensive information about each trip
- **Search & Filter**: Find trips quickly with search and filter options

### Passenger Management
- **Passenger List**: See all passengers for each trip
- **Contact Options**: Send messages via WhatsApp or SMS
- **Message History**: View previous conversations with passengers
- **Broadcast Messages**: Send messages to all passengers at once

### Messaging System
- **Side Panel**: Beautiful slide-in panel for messaging
- **Message History**: View previous messages with timestamp
- **Real-time Messaging**: Send and receive messages (mock data for demo)
- **Multi-Channel**: Support for both WhatsApp and SMS

## Pages

### 1. Trip List (index.html)
- Overview of all trips
- Create new trip functionality
- Quick trip information cards
- Search and filter capabilities

### 2. Trip Details (trip-details.html)
- Detailed trip information
- Driver details and contact info
- Passenger list with messaging options
- Broadcast messaging feature
- Individual passenger messaging

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS variables, Grid, and Flexbox
- **JavaScript (ES6+)**: Vanilla JavaScript for all functionality
- **Responsive Design**: Mobile-first approach, works on all devices

## Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, or Edge)
- No build tools or dependencies required!

### Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/dashboardApp.git
cd dashboardApp
```

2. Open in your browser:
   - Simply open `index.html` in your web browser
   - Or use a local server (recommended):
     ```bash
     # Using Python
     python -m http.server 8000

     # Using Node.js (http-server)
     npx http-server
     ```

3. Navigate to `http://localhost:8000` in your browser

## File Structure

```
dashboardApp/
├── index.html              # Main trips list page
├── trip-details.html       # Trip details and messaging page
├── styles.css              # All styles for the application
├── index-script.js         # JavaScript for index page
├── script.js               # JavaScript for trip details page
├── .gitignore             # Git ignore file
└── README.md              # This file
```

## Usage

### Creating a New Trip
1. Click the "+ New Trip" button on the main page
2. Fill in the driver information
3. Set the date and time
4. Enter pickup and drop-off locations
5. Add optional notes
6. Click "Create Trip"

### Messaging Passengers
1. Open a trip from the main list
2. Click the WhatsApp or SMS icon next to a passenger
3. View message history
4. Type your message and hit Send (or press Enter)
5. Close the panel by clicking X, the overlay, or pressing ESC

### Broadcasting Messages
1. Open a trip from the main list
2. Scroll to the "Send Broadcast Message" section
3. Type your message
4. Select WhatsApp and/or SMS
5. Click "Send to All Passengers"

## Design Features

- **Modern UI**: Clean, professional design
- **Responsive**: Works seamlessly on desktop, tablet, and mobile
- **Smooth Animations**: Polished transitions and interactions
- **Accessible**: Keyboard navigation support (ESC, Enter keys)
- **Color Coded**: Status badges and message types for quick identification

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Backend integration with REST API
- User authentication
- Real-time messaging with WebSocket
- Push notifications
- Trip scheduling and recurring trips
- Payment integration
- GPS tracking
- Route optimization
- Driver ratings and reviews

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

For questions or feedback, please open an issue on GitHub.

---

**Note**: This is a wireframe/prototype application with mock data. For production use, you'll need to integrate with a backend API and implement proper authentication and data storage.
