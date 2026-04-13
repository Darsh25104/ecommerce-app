import React, { useState } from "react";
import axios from "axios";

function UploadProduct() {
  const [image, setImage] = useState(null);
  const [uploadedUrl, setUploadedUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!image) {
      alert("Please select an image first");
      return;
    }

    // FormData is used to send files to backend
    const formData = new FormData();
    formData.append("image", image);

    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:5000/api/products/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUploadedUrl(res.data.imageUrl);
      alert("✅ Image uploaded to Cloudinary!");
    } catch (err) {
      alert("❌ Upload failed: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "auto" }}>
      <h2>Upload Product Image</h2>

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImage(e.target.files[0])}
        style={{ display: "block", marginBottom: "10px" }}
      />

      <button onClick={handleUpload} disabled={loading} style={{ padding: "10px 20px" }}>
        {loading ? "Uploading..." : "Upload Image"}
      </button>

      {/* Show the uploaded image after success */}
      {uploadedUrl && (
        <div style={{ marginTop: "20px" }}>
          <p>✅ Uploaded Image:</p>
          <img src={uploadedUrl} alt="Uploaded" style={{ width: "100%", borderRadius: "8px" }} />
        </div>
      )}
    </div>
  );
}

export default UploadProduct;