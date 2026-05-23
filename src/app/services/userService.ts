export interface UserProfile {
  id: string;
  created_at?: string;
  full_name?: string;
  avatar_url?: string;
  role?: string;
  mobile?: number;
  password?: string;
  phone?: any;
}

export async function createUser(data: UserProfile) {
  return fetch("/api/auth/user", {
    method: "POST",
    body: JSON.stringify(data),
  })
    .then((res) => {
      return res.json();
    })
    .catch((err) => {
      console.log(err);
      throw err; // Re-throw the error so it can be caught by the caller
    });
}

export async function getUsers() {
  return fetch("/api/auth/user", {
    method: "GET",
  })
    .then((res) => {
      return res.json();
    })
    .catch((err) => {
      console.log(err);
      throw err; // Re-throw the error so it can be caught by the caller
    });
}
