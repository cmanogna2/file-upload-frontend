import { useState, useEffect } from "react";

function ImageUpload({ onUpload }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [error, setError] = useState("");

  // ✅ Validate file
  const validateFile = (file) => {
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
    ];

    if (!allowedTypes.includes(file.type)) {
      return "Only JPEG, PNG, WEBP, and GIF files are allowed.";
    }

    const maxSize = 5 * 1024 * 1024; // 5MB

    if (file.size > maxSize) {
      return "File size must be less than 5MB.";
    }

    return null;
  };

  // ✅ Handle file change
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const validationError = validateFile(file);

    if (validationError) {
      setError(validationError);
      setSelectedFile(null);
      setPreviewUrl(null);
      return;
    }

    setError("");
    setSelectedFile(file);

    // Cleanup old preview
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    const newPreviewUrl = URL.createObjectURL(file);
    setPreviewUrl(newPreviewUrl);
  };

  // ✅ Cleanup on unmount / change
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  // ✅ Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedFile) return;

    const formData = new FormData();
    formData.append("image", selectedFile);

    onUpload(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="file" accept="image/*" onChange={handleFileChange} />

      {/* Error Message */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Image Preview */}
      {previewUrl && (
        <img
          src={previewUrl}
          alt="Preview"
          style={{ width: "200px", marginTop: "10px" }}
        />
      )}

      <br />

      <button type="submit" disabled={!selectedFile || error}>
        Upload
      </button>
    </form>
  );
}

export default ImageUpload;