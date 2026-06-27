import { useState, useEffect } from "react";
import { 
  createGallery, createVideo, 
  getGallery, getVideos, 
} from "../api/axios";
import api from "../api/axios";

const Admin = () => {
  const [galleryTitle, setGalleryTitle] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [videoTitle, setVideoTitle] = useState("");
  const [videoUrl, setVideoUrl] = useState("");

  const [photos, setPhotos] = useState([]);
  const [videos, setVideos] = useState([]);
  const [message, setMessage] = useState("");

  // --- MESSAGE AUTO-HIDE LOGIC ---
  const showTemporaryMessage = (msg) => {
    setMessage(msg);
    setTimeout(() => {
      setMessage("");
    }, 2000); // 2 Seconds baad gayab ho jayega
  };

  const refreshData = async () => {
    const p = await getGallery();
    const v = await getVideos();
    setPhotos(p.data);
    setVideos(v.data);
  };

  useEffect(() => { refreshData(); }, []);

  const handleDeleteGallery = async (id) => {
    if (window.confirm("Bhai, pakka delete karna hai image?")) {
      try {
        await api.delete(`/gallery/${id}`);
        showTemporaryMessage("Image uda di gayi!"); // Auto-hide use kiya
        refreshData();
      } catch (err) { console.error(err); }
    }
  };

  const handleDeleteVideo = async (id) => {
    if (window.confirm("Video link delete karein?")) {
      try {
        await api.delete(`/videos/${id}`);
        showTemporaryMessage("Video link delete ho gaya!"); // Auto-hide use kiya
        refreshData();
      } catch (err) { console.error(err); }
    }
  };

  const handleGallerySubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", galleryTitle);
    formData.append("image", imageFile);
    try {
      await createGallery(formData);
      showTemporaryMessage("Image upload ho gayi!"); // Auto-hide use kiya
      setGalleryTitle("");
      setImageFile(null);
      refreshData();
    } catch (err) { showTemporaryMessage("Upload fail!"); }
  };

  const handleVideoSubmit = async (e) => {
    e.preventDefault();
    try {
      await createVideo({ title: videoTitle, embed_url: videoUrl });
      showTemporaryMessage("Video link save ho gaya!"); // Auto-hide use kiya
      setVideoTitle("");
      setVideoUrl("");
      refreshData();
    } catch (err) { showTemporaryMessage("Video save fail!"); }
  };

  return (
    <div className="pt-32 pb-20 px-6 container mx-auto max-w-6xl">
      <h1 className="text-4xl font-black mb-8 text-center uppercase">Admin <span className="text-blue-600">Dashboard</span></h1>
      
      {/* SUCCESS MESSAGE */}
      <div className="h-16 mb-4"> {/* Fixed height wrapper taaki message aane-jaane pe layout jump na kare */}
        {message && (
          <div className="bg-blue-600 text-white p-4 rounded-2xl text-center font-bold shadow-lg animate-pulse">
            {message}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-20">
        <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100">
          <h2 className="text-2xl font-bold mb-6 italic">Add New Design</h2>
          <form onSubmit={handleGallerySubmit} className="space-y-4">
            <input type="text" placeholder="Project Title" className="w-full p-4 rounded-2xl bg-gray-50 outline-none focus:ring-2 focus:ring-blue-600" value={galleryTitle} onChange={(e) => setGalleryTitle(e.target.value)} required />
            <input type="file" className="w-full p-2 text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-blue-50 file:text-blue-700" onChange={(e) => setImageFile(e.target.files[0])} required />
            <button className="w-full bg-blue-600 text-white p-4 rounded-2xl font-bold hover:bg-blue-700 transition">Upload to Gallery</button>
          </form>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100">
          <h2 className="text-2xl font-bold mb-6 italic">Add Video Link</h2>
          <form onSubmit={handleVideoSubmit} className="space-y-4">
            <input type="text" placeholder="Video Title" className="w-full p-4 rounded-2xl bg-gray-50 outline-none focus:ring-2 focus:ring-blue-600" value={videoTitle} onChange={(e) => setVideoTitle(e.target.value)} required />
            <input type="text" placeholder="YouTube Embed URL" className="w-full p-4 rounded-2xl bg-gray-50 outline-none focus:ring-2 focus:ring-blue-600" value={videoUrl} onChange={(e) => setVideoUrl(e.target.value)} required />
            <button className="w-full bg-gray-900 text-white p-4 rounded-2xl font-bold hover:bg-black transition">Save Video</button>
          </form>
        </div>
      </div>

      <div className="space-y-10">
        <h2 className="text-3xl font-black border-b-4 border-blue-600 inline-block pb-2">Manage Content</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="bg-gray-50 p-6 rounded-[2rem]">
            <h3 className="font-bold mb-4 text-xl text-gray-700 underline">Gallery Images ({photos.length})</h3>
            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
              {photos.map(img => (
                <div key={img.id} className="flex items-center justify-between bg-white p-3 rounded-xl shadow-sm border border-gray-100">
                  <div className="flex items-center gap-3">
                    <img src={img.src} alt="" className="w-12 h-12 object-cover rounded-lg" />
                    <span className="font-medium text-sm truncate w-32">{img.title}</span>
                  </div>
                  <button onClick={() => handleDeleteGallery(img.id)} className="bg-red-50 text-red-600 px-4 py-2 rounded-lg font-bold hover:bg-red-600 hover:text-white transition-all">Delete</button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-50 p-6 rounded-[2rem]">
            <h3 className="font-bold mb-4 text-xl text-gray-700 underline">Video Links ({videos.length})</h3>
            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
              {videos.map(vid => (
                <div key={vid.id} className="flex items-center justify-between bg-white p-3 rounded-xl shadow-sm border border-gray-100">
                  <span className="font-medium text-sm truncate w-40">{vid.title}</span>
                  <button onClick={() => handleDeleteVideo(vid.id)} className="bg-red-50 text-red-600 px-4 py-2 rounded-lg font-bold hover:bg-red-600 hover:text-white transition-all">Delete</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;