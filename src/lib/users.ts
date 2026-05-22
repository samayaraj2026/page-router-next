
export interface AppUser {
  id: string;
  name: string;
  email: string;
  password: string;
}

const users: AppUser[] = [
  { id: "1", name: "Admin User", email: "admin@example.com", password: "admin123" },
  { id: "2", name: "John Doe", email: "user@example.com", password: "user123" },
];


export function findUser(email: string, password: string): AppUser | undefined {
  return users.find((u) => u.email === email && u.password === password);
}

export function findUserByEmail(email: string): AppUser | undefined {
  return users.find((u) => u.email === email);
}

export function addUser(name: string, email: string, password: string): AppUser {
  const newUser: AppUser = {
    id: String(users.length + 1),
    name,
    email,
    password,
  };
  users.push(newUser);
  return newUser;
}

