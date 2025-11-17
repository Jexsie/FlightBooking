// Ticket management module

const ticketsManager = {
  // Price mapping for flight classes
  priceMap: {
    economy: 150,
    business: 350,
    first: 600,
  },

  // Book one or more tickets
  bookTickets(ownerEmail, bookingData) {
    const {
      passengerName,
      passengerEmail,
      departureDate,
      flightClass,
      numberOfTickets,
    } = bookingData;

    // Validate input
    if (
      !passengerName ||
      !passengerEmail ||
      !departureDate ||
      !flightClass ||
      !numberOfTickets
    ) {
      throw new Error("All fields are required");
    }

    if (numberOfTickets < 1 || numberOfTickets > 10) {
      throw new Error("Number of tickets must be between 1 and 10");
    }

    if (!this.priceMap[flightClass]) {
      throw new Error("Invalid flight class");
    }

    // Validate departure date
    const departure = new Date(departureDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (departure < today) {
      throw new Error("Departure date cannot be in the past");
    }

    const price = this.priceMap[flightClass];
    const tickets = [];

    // Create multiple tickets if needed
    for (let i = 0; i < numberOfTickets; i++) {
      const ticket = {
        id: this.generateTicketId(),
        ownerEmail: ownerEmail,
        passengerName: passengerName.trim(),
        passengerEmail: passengerEmail.toLowerCase().trim(),
        departureDate: departureDate,
        flightClass: flightClass,
        price: price,
        status: "confirmed",
        bookingDate: new Date().toISOString(),
        route: {
          from: "France",
          to: "Spain",
        },
      };

      storage.saveTicket(ticket);
      tickets.push(ticket);
    }

    return tickets;
  },

  // Get all tickets
  getAllTickets() {
    return storage.getTickets();
  },

  // Get tickets by owner email
  getTicketsByOwner(ownerEmail) {
    const tickets = storage.getTickets();
    return tickets.filter(
      (ticket) => ticket.ownerEmail === ownerEmail.toLowerCase().trim()
    );
  },

  // Get ticket by ID
  getTicketById(id) {
    const tickets = storage.getTickets();
    return tickets.find((ticket) => ticket.id === id) || null;
  },

  // Generate unique ticket ID
  generateTicketId() {
    const prefix = "TKT";
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substr(2, 5).toUpperCase();
    return `${prefix}-${timestamp}-${random}`;
  },
};
