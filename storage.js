// Storage utility for managing localStorage and sessionStorage

const storage = {
  // User management
  getUsers() {
    const users = localStorage.getItem("flightBookingUsers");
    return users ? JSON.parse(users) : [];
  },

  saveUser(user) {
    const users = this.getUsers();
    // Check if user already exists
    if (users.find((u) => u.email === user.email)) {
      throw new Error("User with this email already exists");
    }
    users.push(user);
    localStorage.setItem("flightBookingUsers", JSON.stringify(users));
    return user;
  },

  getUserByEmail(email) {
    const users = this.getUsers();
    return users.find((u) => u.email === email) || null;
  },

  // Ticket management
  getTickets() {
    const tickets = localStorage.getItem("flightBookingTickets");
    return tickets ? JSON.parse(tickets) : [];
  },

  saveTicket(ticket) {
    const tickets = this.getTickets();
    tickets.push(ticket);
    localStorage.setItem("flightBookingTickets", JSON.stringify(tickets));
    return ticket;
  },

  saveTickets(tickets) {
    localStorage.setItem("flightBookingTickets", JSON.stringify(tickets));
  },

  // Session management
  setCurrentUser(user) {
    sessionStorage.setItem("currentUser", JSON.stringify(user));
  },

  getCurrentUser() {
    const user = sessionStorage.getItem("currentUser");
    return user ? JSON.parse(user) : null;
  },

  clearCurrentUser() {
    sessionStorage.removeItem("currentUser");
  },

  // Utility methods
  clearAll() {
    localStorage.removeItem("flightBookingUsers");
    localStorage.removeItem("flightBookingTickets");
    sessionStorage.removeItem("currentUser");
  },
};
