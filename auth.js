// Authentication module

const auth = {
  // Register a new user
  register(name, email, password) {
    // Validate input
    if (!name || !email || !password) {
      throw new Error("All fields are required");
    }

    if (password.length < 6) {
      throw new Error("Password must be at least 6 characters long");
    }

    // Check if user already exists
    const existingUser = storage.getUserByEmail(email);
    if (existingUser) {
      throw new Error("User with this email already exists");
    }

    // Create new user (in a real app, password would be hashed)
    const user = {
      id: this.generateId(),
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: password, // In production, this should be hashed
      createdAt: new Date().toISOString(),
    };

    // Save user
    storage.saveUser(user);

    // Auto-login after registration
    this.login(email, password);

    return user;
  },

  // Login user
  login(email, password) {
    if (!email || !password) {
      throw new Error("Email and password are required");
    }

    const user = storage.getUserByEmail(email.toLowerCase().trim());
    if (!user) {
      throw new Error("Invalid email or password");
    }

    if (user.password !== password) {
      throw new Error("Invalid email or password");
    }

    // Set current user in session
    const { password: _, ...userWithoutPassword } = user;
    storage.setCurrentUser(userWithoutPassword);

    return userWithoutPassword;
  },

  // Logout user
  logout() {
    storage.clearCurrentUser();
  },

  // Check if user is authenticated
  isAuthenticated() {
    return storage.getCurrentUser() !== null;
  },

  // Get current user
  getCurrentUser() {
    return storage.getCurrentUser();
  },

  // Generate unique ID
  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  },
};
