import React, { useEffect, useState } from "react";
import * as api from "../utils/api";
import "../styles/dashboard.css";
import "../styles/lists.css";
import "../styles/resourceLibrary.css";

export default function ResourceLibrary() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [file, setFile] = useState(null);

  useEffect(() => {
    const fetchResources = async () => {
      try {
        setLoading(true);
        setErr("");
        const res = await api.getResources(); // backend returns all resources
        setResources(res.data || []);
      } catch (e) {
        setErr(e.response?.data?.message || e.message || "Failed to load resources");
      } finally {
        setLoading(false);
      }
    };

    fetchResources();
  }, []);

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleUpload = async () => {
    if (!file) return alert("Select a file first");
    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      const res = await api.uploadResource(formData); // backend handles general upload
      setResources((prev) => [...prev, res.data]);
      setFile(null);
    } catch (e) {
      alert(e.response?.data?.message || e.message || "Failed to upload file");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Delete this resource?");
    if (!confirmDelete) return;

    try {
      setLoading(true);
      await api.deleteResource(id);
      setResources((prev) => prev.filter((res) => res.id !== id));
    } catch (e) {
      alert(e.response?.data?.message || e.message || "Failed to delete resource");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading resources...</div>;
  if (err) return <div className="error-message">{err}</div>;

  return (
    <div className="resource-library-container">
      <div className="resource-header">
        <h2>Resource Library</h2>
        <div className="upload-section">
          <input type="file" onChange={handleFileChange} />
          <button className="upload-btn" onClick={handleUpload}>
            Upload
          </button>
        </div>
      </div>

      <div className="resource-list">
        {resources.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📂</div>
            <h3 className="empty-title">No Resources Found</h3>
            <p className="empty-description">Upload files to share across events.</p>
          </div>
        ) : (
          resources.map((res) => (
            <div key={res.id} className="resource-item">
              <span className="resource-name">{res.fileName}</span>
              <div className="resource-actions">
                <a
                  href={res.fileUrl || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="action-btn-small btn-view"
                >
                  🔗 View
                </a>
                <button
                  className="action-btn-small btn-delete"
                  onClick={() => handleDelete(res.id)}
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
