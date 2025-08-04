import React, { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "./Navbar"; 
import '../styles/MyStats.css'; 
import Footer from "./Footer.js";

const STAT_OPTIONS = [
  { key: "PPG", label: "Points PG" },
  { key: "3PG", label: "3P Made PG" },
  { key: "3P%", label: "3P %" },
  { key: "2P%", label: "2P %" },
  { key: "APG", label: "Assists PG" },
  { key: "ORB", label: "Offensive Rebounds" },
  { key: "DRB", label: "Defensive Rebounds" },
  { key: "BPG", label: "Blocks PG" },
  { key: "SPG", label: "Steals PG" },
  { key: "TO", label: "Turnovers PG" },
  { key: "FPG", label: "Fouls PG" },
];

const MyStats = () => {
  const [stats, setStats] = useState([]);
  const [filteredStats, setFilteredStats] = useState([]);
  const [selectedStats, setSelectedStats] = useState([]);
  const [homeChecked, setHomeChecked] = useState(false);
  const [awayChecked, setAwayChecked] = useState(false);


  const [search, setSearch] = useState("");
  const [team, setTeam] = useState("");

  // Fetch data from backend
  useEffect(() => {
    const fetchStats = async () => {
      const token = localStorage.getItem("access_token");
      if (!token) return;

      try {
        const response = await axios.get("http://127.0.0.1:8000/api/mystats/", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setStats(response.data);
        setFilteredStats(response.data);
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    };

    fetchStats();
  }, []);

  // Apply filters
  useEffect(() => {
    let filtered = stats.filter((p) =>
      p.player_name.toLowerCase().includes(search.toLowerCase()) &&
      p.opponent_team.toLowerCase().includes(team.toLowerCase())
      
    );
    // 📦 Apply Έδρα filter if checked
  if (homeChecked && !awayChecked) {
    filtered = filtered.filter((p) => p.location === "ΕΝΤΟΣ");
  } else if (awayChecked && !homeChecked) {
    filtered = filtered.filter((p) => p.location === "ΕΚΤΟΣ");
  } else if (!homeChecked && !awayChecked) {
    // Show all
    filtered = filtered;
  } else {
    // Both checked – keep all
    filtered = filtered;
  }

    setFilteredStats(filtered);
  }, [search, team, stats, homeChecked, awayChecked]);

  // Toggle stat checkbox
  const toggleStat = (key) => {
    setSelectedStats((prev) =>
      prev.includes(key)
        ? prev.filter((k) => k !== key)
        : [...prev, key]
    );
  };

  // Compute player aggregates
  const getStatsForPlayer = (playerName) => {
    const games = filteredStats.filter(p => p.player_name === playerName);
    const totalGames = games.length;
    if (totalGames === 0) return {};

    const sum = (key) => games.reduce((acc, g) => acc + (g[key] || 0), 0);

    const totalPoints = sum("points");
    const total3PM = sum("three_pointers_made");
    const total3PA = sum("three_pointers_attempted");
    const total2PM = sum("two_pointers_made");
    const total2PA = sum("two_pointers_attempted");
    const assists = sum("assists");
    const orbs = sum("offensive_rebounds");
    const drbs = sum("defensive_rebounds");
    const steals = sum("steals");
    const blocks = sum("blocks");
    const turnovers = sum("turnovers");
    const fouls = sum("fouls_against");

    return {
        
      PPG: (totalPoints / totalGames).toFixed(1),
      "3PG": (total3PM / totalGames).toFixed(1),
      "3P%": total3PA ? ((total3PM / total3PA) * 100).toFixed(1) + "%" : "N/A",
      "2P%": total2PA ? ((total2PM / total2PA) * 100).toFixed(1) + "%" : "N/A",
      APG: (assists / totalGames).toFixed(1),
      ORB: (orbs / totalGames).toFixed(1),
      DRB: (drbs / totalGames).toFixed(1),
      BPG: (blocks / totalGames).toFixed(1),
      SPG: (steals / totalGames).toFixed(1),
      TO: (turnovers / totalGames).toFixed(1),
      FPG: (fouls / totalGames).toFixed(1),
    };
  };

  // Unique player names
  const playerNames = [...new Set(filteredStats.map(p => p.player_name))];

  return (
    <div>
    <Navbar/> 
    <div style={styles.container}>
      
      <h2 style={styles.title}>📊 My Stats Dashboard</h2>

      {/* Filters */}
      <div style={styles.filters}>
        <input
          type="text"
          placeholder="Search Player"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.input}
        />
        <input
          type="text"
          placeholder="Opponent Team (exact match)"
          value={team}
          onChange={(e) => setTeam(e.target.value)}
          style={styles.input}
        />
      </div>
            <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "10px" }}>
        <label>
          <input
            type="checkbox"
            checked={homeChecked}
            onChange={() => setHomeChecked(prev => !prev)}
          /> Εντός
        </label>
        <label>
          <input
            type="checkbox"
            checked={awayChecked}
            onChange={() => setAwayChecked(prev => !prev)}
          /> Εκτός
        </label>
      </div>

      
      <div style={styles.checkboxList}>
        {STAT_OPTIONS.map(({ key, label }) => (
          <label class="container">
            <input
              type="checkbox"
              checked={selectedStats.includes(key)}
              onChange={() => toggleStat(key)}
            />
            <div class="checkmark"></div>
            {label}
          </label>
        ))}
        
      </div>

      {/* Stats Table */}
      <div style={styles.tableWrapper}>
  {selectedStats.length === 0 ? (
    // 🔽 RAW GAME LOG TABLE
    <table style={styles.table}>
      <thead>
  <tr>
    <th style={styles.th}>Ομάδα</th>
    <th style={styles.th}>Παίκτης</th>
    <th style={styles.th}>Πόντοι</th>
    <th style={styles.th}>Χρόνος</th>
    <th style={styles.th}>F/T</th>
    <th style={styles.th}>2P</th>
    <th style={styles.th}>3P</th>
    <th style={styles.th}>Αμ. Ριμπ.</th>
    <th style={styles.th}>Επ. Ριμπ.</th>
    <th style={styles.th}>Ασ.</th>
    <th style={styles.th}>Κλ.</th>
    <th style={styles.th}>Κοψίματα</th>
    <th style={styles.th}>Λάθη</th>
    <th style={styles.th}>Φάουλ Υπέρ</th>
    <th style={styles.th}>Φάουλ Κατά</th>
    <th style={styles.th}>PIR</th>
    <th style={styles.th}>ΕΔΡΑ</th>
  </tr>
</thead>
<tbody>
  {filteredStats.map((stat, index) => (
    <tr key={index}>
      <td style={styles.td}>{stat.opponent_team}</td>
      <td style={styles.td}>{stat.player_name}</td>
      <td style={styles.td}>{stat.points}</td>
      <td style={styles.td}>{stat.time}</td>
      <td><span  style={styles.underlineCell}> {stat.ft_made}/{stat.ft_attempted}</span></td>
      <td><span   style={styles.underlineCell}>{stat.two_pointers_made}/{stat.two_pointers_attempted}</span></td>
      <td><span  style={styles.underlineCell}>{stat.three_pointers_made ?? 0}/{stat.three_pointers_attempted ?? 0 }</span></td> 
      <td style={styles.td}>{stat.defensive_rebounds}</td>
      <td style={styles.td}>{stat.offensive_rebounds}</td>
      <td style={styles.td}>{stat.assists}</td>
      <td style={styles.td}>{stat.steals}</td>
      <td style={styles.td}>{stat.blocks}</td>
      <td style={styles.td}>{stat.turnovers}</td>
      <td style={styles.td}>{stat.fouls_committed}</td>
      <td style={styles.td}>{stat.fouls_against}</td>
      <td style={styles.td}>{stat.pir}</td>
      <td style={styles.td}>{stat.location}</td>
    </tr>
  ))}
</tbody>

    </table>
  ) : (
    // 🔽 AGGREGATE STATS TABLE
    <table style={styles.table}>
      <thead>
        <tr>
          <th style={styles.th}>Player</th>
          {selectedStats.map((key) => (
            <th key={key} style={styles.th}>{key}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {playerNames.map((name) => {
          const stat = getStatsForPlayer(name);
          return (
            <tr key={name}>
              <td style={styles.td}>{name}</td>
              {selectedStats.map((key) => (
                <td key={key} style={styles.td}>{stat[key]}</td>
              ))}
            </tr>
          );
        })}
      </tbody>
    </table>
  )}
</div>

    </div>
    <Footer/>
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    maxHeight: "500px",        
    overflowY: "auto", 
    padding: "20px",
    background: "#ffffff",
    borderRadius: "30px",
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    maxWidth: "100%",
    color: 'rgb(8, 7, 7)',
    margin: "80px auto",
    marginBottom: "10px",
    marginTop: "300px",
    backdropFilter: 'blur(10px)',
    background: 'rgba(51, 54, 56, 0.29)',
    border: '3px solid rgba(255, 255, 255, 0.2)',
    
  },
  title: {
  fontWeight: 'bold',
  fontSize: '20px',
  marginBottom: '10px',
  borderBottom: '1px solid #eee',
  paddingBottom: '6px',
  alignItems: 'center',
  gap: '6px',
  color: 'rgb(0, 0, 0)',
  
  },
  filters: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "20px",
    marginBottom: "20px",
    
    
  },
  input: {
    padding: "8px",
    fontSize: "16px",
    border: "1px solid #ccc",
    minWidth: "220px",
    borderRadius: "15px",
    
  },
  checkboxList: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "9px",
    margin: "20px 0",
    color:"black",
    
    
  },
  checkboxLabel: {
    fontSize: "19px",
    display: "flex",
    alignItems: "center",
    gap: "2px",
    alignitems: "center"
  },
  tableWrapper: {
    overflowX: "auto",
    marginTop: "20px",
    fontWeight: 'bold',
    
  },
  table: {
    borderCollapse: "separate",
    borderSpacing: "0",
    width: "100%",
    fontSize: "14px",
    backgroundColor: "#ffffff0a", // semi-transparent
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.15)",
    backdropFilter: "blur(6px)", // glassy look
    color: "black",
  },
  
  th: {
    backgroundColor: "#1f2a40",
    color: "#ffffff",
    padding: "12px",
    fontWeight: "600",
    fontSize: "13px",
    borderBottom: "1px solid #3d3d3d",
    textTransform: "uppercase",
    letterSpacing: "0.03em",
    textAlign: "center",
  },
  
  td: {
    padding: "12px",
    fontSize: "14px",
    textAlign: "center",
    verticalAlign: "middle",
    whiteSpace: "nowrap",
    borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
    fontFamily: "'Inter', 'Segoe UI', monospace",
    transition: "background-color 0.2s ease",
  },
  
 
  
  
  
  
};

export default MyStats;
