import api from "~/lib/tokenUnifier"

export async function fetchUserData() {
  try {
    const token = localStorage.getItem('accessToken');
    const email = localStorage.getItem('userEmail');

    if (!token && !email) {
      throw new Error('No token or email found');
    }

    let response;
    if (token) {
      response = await api.get('/users/me');
    } else if (email) {
      response = await api.get(`/users/email/${email}`);
    }

    return response.data;
  } catch (error) {
    console.error('Error fetching user data:', error);
    throw error;
  }
}
