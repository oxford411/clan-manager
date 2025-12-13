import { User, Vote, PointLog, RaidParty, Notification, UserRole, UserStatus } from "../types";
import { INITIAL_ADMIN, INITIAL_USER } from "../constants";

// Simulating a database in memory
class MockDatabase {
  users: User[] = [INITIAL_ADMIN, INITIAL_USER];
  votes: Vote[] = [];
  pointLogs: PointLog[] = [];
  raidParties: RaidParty[] = [];
  notifications: Notification[] = [];
  currentUser: User | null = null;

  constructor() {
    // Generate some dummy history logs
    this.pointLogs.push({
      id: 'log_1', userId: 'user_01', jnId: 'user', change: 50, reason: '레이드 참여: 화염 군주', timestamp: new Date(Date.now() - 86400000)
    });
    this.pointLogs.push({
      id: 'log_2', userId: 'user_01', jnId: 'user', change: 100, reason: '레이드 참여: 얼음 여왕', timestamp: new Date(Date.now() - 172800000)
    });
  }

  // Auth
  async login(jnId: string): Promise<User> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = this.users.find(u => u.jnId === jnId);
        if (user) {
          if (user.status === UserStatus.PENDING) {
             // Let them login but UI handles the blocking
          }
          user.lastLogin = new Date();
          this.currentUser = user;
          resolve(user);
        } else {
          reject(new Error("유효하지 않은 JN ID입니다."));
        }
      }, 500);
    });
  }

  async signup(jnId: string, email: string, jobClass: string): Promise<void> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (this.users.find(u => u.jnId === jnId)) {
          reject(new Error("이미 존재하는 JN ID입니다."));
          return;
        }
        const newUser: User = {
          id: `user_${Date.now()}`,
          jnId,
          email,
          role: UserRole.USER,
          status: UserStatus.PENDING,
          points: 0,
          lastLogin: new Date(),
          characters: [{ id: `char_${Date.now()}`, name: jnId, jobClass }] // Use jnId as charName
        };
        this.users.push(newUser);
        resolve();
      }, 500);
    });
  }

  logout() {
    this.currentUser = null;
  }

  // User Management
  async getUsers(): Promise<User[]> {
    return new Promise(resolve => setTimeout(() => resolve([...this.users]), 300));
  }

  async updateUserStatus(userId: string, status: UserStatus): Promise<void> {
    const user = this.users.find(u => u.id === userId);
    if (user) user.status = status;
  }

  // Voting
  async getVotes(): Promise<Vote[]> {
    return new Promise(resolve => setTimeout(() => resolve([...this.votes]), 300));
  }

  async createVote(vote: Vote): Promise<void> {
    this.votes.push(vote);
  }

  async joinVote(voteId: string, userId: string, characterId: string, wantedItems: string[]): Promise<void> {
    const vote = this.votes.find(v => v.id === voteId);
    if (vote) {
      // Remove existing vote if any to update
      vote.participants = vote.participants.filter(p => p.userId !== userId);
      vote.participants.push({ userId, characterId, wantedItems });
    }
  }

  // Points
  async getPointLogs(): Promise<PointLog[]> {
    return new Promise(resolve => setTimeout(() => resolve([...this.pointLogs]), 300));
  }

  async adjustPoints(userId: string, amount: number, reason: string): Promise<void> {
    const user = this.users.find(u => u.id === userId);
    if (user) {
      user.points += amount;
      const log: PointLog = {
        id: `log_${Date.now()}`,
        userId: user.id,
        jnId: user.jnId,
        change: amount,
        reason,
        timestamp: new Date()
      };
      this.pointLogs.unshift(log);
      
      // Create Notification
      this.notifications.unshift({
        id: `notif_${Date.now()}`,
        userId: user.id,
        message: `포인트가 ${amount}만큼 변경되었습니다. 사유: ${reason}`,
        change: amount,
        read: false,
        timestamp: new Date()
      });
    }
  }

  async getNotifications(userId: string): Promise<Notification[]> {
     return this.notifications.filter(n => n.userId === userId);
  }
  
  async markNotificationsRead(userId: string): Promise<void> {
      this.notifications.forEach(n => {
          if(n.userId === userId) n.read = true;
      });
  }
}

export const db = new MockDatabase();