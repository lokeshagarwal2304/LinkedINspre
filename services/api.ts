/**
 * LinkedInspire Backend Simulation Service
 * Mimics a real REST API with network latency and persistence via localStorage.
 */

const LATENCY = 800; // Simulated ms delay

export interface User {
  id: string;
  email: string;
  name: string;
  enrolledWorkshops: number[]; // IDs of workshops
}

class BackendSimulator {
  private static instance: BackendSimulator;
  
  private constructor() {
    this.initializeDB();
  }

  public static getInstance(): BackendSimulator {
    if (!BackendSimulator.instance) {
      BackendSimulator.instance = new BackendSimulator();
    }
    return BackendSimulator.instance;
  }

  private initializeDB() {
    if (!localStorage.getItem('ls_users')) localStorage.setItem('ls_users', JSON.stringify([]));
    if (!localStorage.getItem('ls_session')) localStorage.setItem('ls_session', 'null');
  }

  private async delay() {
    return new Promise(resolve => setTimeout(resolve, LATENCY));
  }

  // --- AUTH ENDPOINTS ---

  async signUp(name: string, email: string): Promise<User> {
    await this.delay();
    const users: User[] = JSON.parse(localStorage.getItem('ls_users') || '[]');
    
    if (users.find(u => u.email === email)) {
      throw new Error('User already exists');
    }

    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      enrolledWorkshops: []
    };

    users.push(newUser);
    localStorage.setItem('ls_users', JSON.stringify(users));
    localStorage.setItem('ls_session', JSON.stringify(newUser));
    return newUser;
  }

  async login(email: string): Promise<User> {
    await this.delay();
    const users: User[] = JSON.parse(localStorage.getItem('ls_users') || '[]');
    const user = users.find(u => u.email === email);
    
    if (!user) {
      throw new Error('User not found. Please sign up.');
    }

    localStorage.setItem('ls_session', JSON.stringify(user));
    return user;
  }

  async getCurrentSession(): Promise<User | null> {
    const session = localStorage.getItem('ls_session');
    return session ? JSON.parse(session) : null;
  }

  async logout() {
    localStorage.setItem('ls_session', 'null');
  }

  // --- WORKSHOP ENDPOINTS ---

  async enrollInWorkshop(workshopId: number): Promise<User> {
    await this.delay();
    const session = await this.getCurrentSession();
    if (!session) throw new Error('Unauthorized');

    const users: User[] = JSON.parse(localStorage.getItem('ls_users') || '[]');
    const userIndex = users.findIndex(u => u.id === session.id);

    if (!users[userIndex].enrolledWorkshops.includes(workshopId)) {
      users[userIndex].enrolledWorkshops.push(workshopId);
      localStorage.setItem('ls_users', JSON.stringify(users));
      localStorage.setItem('ls_session', JSON.stringify(users[userIndex]));
    }

    return users[userIndex];
  }
}

export const api = BackendSimulator.getInstance();