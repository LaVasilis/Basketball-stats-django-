// src/services/api.js
export const fetchPlayers = async (token) => {
    const response = await axios.get(`${API_URL}/players/`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  };
  