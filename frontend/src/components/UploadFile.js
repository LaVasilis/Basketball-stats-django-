import { useState } from "react";
import axios from "axios";
import * as XLSX from "xlsx";
import '../styles/UploadFile.css'; 

const UploadFile = () => {
    const [file, setFile] = useState(null);
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Handle file selection
    const handleFileChange = (event) => {
        const selectedFile = event.target.files[0];  // ✅ Use a different variable
    
        if (!selectedFile) {
            console.log("No file selected.");
            return;
        }
    
        
        setFile(selectedFile);  
    
        const reader = new FileReader();
        reader.onload = (e) => {
            const binaryStr = e.target.result;
            const workbook = XLSX.read(binaryStr, { type: "binary" });

            const sheetName = workbook.SheetNames[0]; 
            const sheet = workbook.Sheets[sheetName];
    
            const parsedData = XLSX.utils.sheet_to_json(sheet);
            setData(parsedData); 
        };
    
        reader.readAsBinaryString(selectedFile);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        const droppedFile = e.dataTransfer.files[0];
        if (droppedFile) {
          setFile(droppedFile);
          handleFileRead(droppedFile); 
        }
      };
      
      const handleFileRead = (file) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const binaryStr = e.target.result;
          const workbook = XLSX.read(binaryStr, { type: "binary" });
          const sheetName = workbook.SheetNames[0];
          const sheet = workbook.Sheets[sheetName];
          const parsedData = XLSX.utils.sheet_to_json(sheet);
          setData(parsedData);
        };
        reader.readAsBinaryString(file);
      };
      

    // Handle file upload
    const handleUpload = async () => {
        if (!file) {
            alert("Please select a file first!");
            return;
        }

        // Get the token from localStorage
        const token = localStorage.getItem('access_token');
        if (!token) {
            setError("You must be logged in to upload a file.");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        setLoading(true);
        setError(null);

        try {
            const response = await axios.post("http://127.0.0.1:8000/api/upload/", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                    "Authorization": `Bearer ${token}`,
                },
            });
            setData(response.data.data); // Store the uploaded data
            console.log("Raw Data before cleaning:", data);
        } catch (error) {
            console.error("Upload error:", error);
            setError("Failed to upload file. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    // Clean up data by removing zeros, nulls, and unwanted characters
    const cleanData = (data) => {
        
        if (!data) return {};

        const cleanedData = {};

        Object.keys(data).forEach((key) => {
            // Remove entries with zero or null values
            const cleanedValues = Object.values(data[key]).map(value => value === null ? 0 : value);  

            cleanedData[key] = cleanedValues;  
        });
        console.log("Cleaned Data: ", cleanedData);
        return cleanedData;  
    };

    const cleanedData = cleanData(data);
    const styles = {
        panel: {
            background: "#3d3545",
            boxShadow: "10px 19px 16px rgba(0, 0, 0, 0.1)",
            borderRadius: "18px",
            padding: "15px",
            margin: "20px auto",
            maxWidth: "80%",
            textAlign: "center",
           
        },
        title: {
            fontSize: "25px",
            fontWeight: "bold",
            color: "#ffffff",
            marginBottom: "25px",
        },
        tableWrapper: {
            overflowX: "auto",
        },
        table: {
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "15px",
            textAlign: "left",
        },
        th: {
            backgroundColor: "#5d23a4",
            color: "#ffffff",
            padding: "10px",
            fontWeight: "bold",
            borderBottom: "2px solid #000000",
        },
        td: {
            padding: "15px",
            borderBottom: "1px solid #ddd",
        },
        tr: {
            backgroundColor: "#9250e2",
            color: "#333333",
            fontWeight: "bold",
        },
        trHover: {
            backgroundColor: "#7FFF00",
        },
    };
   
    return (
        <>
          <div className="upload-container">
            <label htmlFor="file-upload" className="custom-upload-label">
              📤 Choose Excel File
            </label>
            <div
            className="drop-zone"
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            onDragEnter={(e) => e.preventDefault()}
            >
            <p>📥 Drag & drop your Excel file here or click below to upload</p>
            </div>

      
            <input
              id="file-upload"
              type="file"
              accept=".xlsx, .xls"
              onChange={handleFileChange}
              className="hidden-upload"
            />
      
            <button
              onClick={handleUpload}
              disabled={loading}
              className={`upload-button ${loading ? "disabled" : ""}`}
            >
              {loading ? "Uploading..." : "Upload"}
            </button>
      
            {error && <p className="upload-error">{error}</p>}
          </div>
      
          {data && data.length > 0 && (
            <div style={styles.panel}>
              <h2 style={styles.title}>📂 Uploaded Data</h2>
              <div style={styles.tableWrapper}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      {Object.keys(data[0]).map((key) => (
                        <th key={key} style={styles.th}>
                          {key}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {data.map((row, index) => (
                      <tr key={index} style={styles.tr}>
                        {Object.keys(row).map((key) => (
                          <td key={key} style={styles.td}>
                            {row[key]}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      );
      
        
        
    
};

export default UploadFile;
