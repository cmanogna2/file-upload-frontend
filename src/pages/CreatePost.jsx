import ImageUpload from "../components/ImageUpload";

function CreatePost() {
  const handleUpload = (formData) => {
    console.log(formData.get("image")); // check file
  };

  return (
    <div>
      <h2>Create Post</h2>
      <ImageUpload onUpload={handleUpload} />
    </div>
  );
}

export default CreatePost;