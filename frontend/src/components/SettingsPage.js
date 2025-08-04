import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "../styles/Settings.css";

const SettingsPage = () => {
  const [players, setPlayers] = useState([]);
  const [editedPlayers, setEditedPlayers] = useState({});
  const [error, setError] = useState(null);
  const token = localStorage.getItem("access_token");

 
  useEffect(() => {
    const fetchPlayers = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/mystats/", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPlayers(response.data);
      } catch (err) {
        setError("Failed to load player data.");
        console.error(err);
      }
    };

    fetchPlayers();
  }, [token]);

  
  const handleFieldChange = (id, field, value) => {
    setEditedPlayers((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        [field]: value,
      },
    }));
  };

  
  const handleSave = async (id) => {
    try {
      const response = await axios.put(
        `http://localhost:8000/api/player/update/${id}/`,
        editedPlayers[id],
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

    
      setPlayers((prev) =>
        prev.map((p) => (p.id === id ? { ...p, ...editedPlayers[id] } : p))
      );

      setEditedPlayers((prev) => {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      });
    } catch (err) {
      console.error("Update failed:", err);
      setError("Failed to save changes.");
    }
  };

  
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/api/player/delete/${id}/`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setPlayers((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
      setError("Failed to delete player.");
    }
  };

  return (
    <div>
      <Navbar />
      <div className="settings-container">
        <h2>⚙️ Manage Player Stats</h2>
        {error && <p className="settings-error">{error}</p>}

        {players.length === 0 ? (
          <p>No data uploaded yet.</p>
        ) : (
          <table className="settings-table">
           <thead>
  <tr>
    <th>Player</th>
    <th>Team</th>
    <th>Points</th>
    <th>Assists</th>
    <th>Steals</th>
    <th>Blocks</th>
    <th>Fouls</th>
    <th>Turnovers</th>
    <th>FT Made</th>
    <th>FT Attempted</th>
    <th>2p Made</th>
    <th>2p Attempted</th>
    <th>3p Made</th>
    <th>3p Attempted</th>
    <th>Actions</th>
  </tr>
</thead>

            <tbody>
              {players.map((player) => (
                <tr key={player.id}>
                  <td>{player.player_name}</td>
                  <td>{player.opponent_team}</td>
                  
                  <td>
                    <input
                      type="number"
                      value={
                        editedPlayers[player.id]?.points ?? player.points ?? 0
                      }
                      onChange={(e) =>
                        handleFieldChange(player.id, "points", e.target.value)
                      }
                      className="editable-input"
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={
                        editedPlayers[player.id]?.assists ?? player.assists ?? 0
                      }
                      onChange={(e) =>
                        handleFieldChange(player.id, "assists", e.target.value)
                      }
                      className="editable-input"
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={editedPlayers[player.id]?.steals ?? player.steals ?? 0}
                      onChange={(e) => handleFieldChange(player.id, "steals", e.target.value)}
                      className="editable-input"
                    />
                  </td>

                  <td>
                    <input
                      type="number"
                      value={editedPlayers[player.id]?.blocks ?? player.blocks ?? 0}
                      onChange={(e) => handleFieldChange(player.id, "blocks", e.target.value)}
                      className="editable-input"
                    />
                  </td>

                  <td>
                    <input
                      type="number"
                      value={editedPlayers[player.id]?.fouls ?? player.fouls ?? 0}
                      onChange={(e) => handleFieldChange(player.id, "fouls", e.target.value)}
                      className="editable-input"
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={editedPlayers[player.id]?.turnovers ?? player.turnovers ?? 0}
                      onChange={(e) => handleFieldChange(player.id, "turnovers", e.target.value)}
                      className="editable-input"
                    />
                  </td>

                  <td>
                    <input
                      type="number"
                      value={editedPlayers[player.id]?.ft_made ?? player.ft_made ?? 0}
                      onChange={(e) => handleFieldChange(player.id, "ft_made", e.target.value)}
                      className="editable-input"
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={editedPlayers[player.id]?.ft_attempted ?? player.ft_attempted ?? 0}
                      onChange={(e) => handleFieldChange(player.id, "ft_attempted", e.target.value)}
                      className="editable-input"
                    />
                  </td>


                  <td>
                    <input
                      type="number"
                      value={editedPlayers[player.id]?.two_pointers_made ?? player.two_pointers_made ?? 0}
                      onChange={(e) => handleFieldChange(player.id, "two_pointers_made", e.target.value)}
                      className="editable-input"
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={editedPlayers[player.id]?.two_pointers_attempted ?? player.two_pointers_attempted ?? 0}
                      onChange={(e) => handleFieldChange(player.id, "two_pointers_attempted", e.target.value)}
                      className="editable-input"
                    />
                  </td>

                  <td>
                    <input
                      type="number"
                      value={editedPlayers[player.id]?.three_pointers_made ?? player.three_pointers_made ?? 0}
                      onChange={(e) => handleFieldChange(player.id, "three_pointers_made", e.target.value)}
                      className="editable-input"
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={editedPlayers[player.id]?.three_pointers_attempted ?? player.three_pointers_attempted ?? 0}
                      onChange={(e) => handleFieldChange(player.id, "three_pointers_attempted", e.target.value)}
                      className="editable-input"
                    />
                  </td>






                  <td>
                    <button
                      onClick={() => handleSave(player.id)}
                      className="settings-save-btn"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => handleDelete(player.id)}
                      className="settings-delete-btn"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default SettingsPage;
