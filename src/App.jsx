import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function App() {
  const [photos, setPhotos] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true); // start true for smooth preload

  const fetchPhotos = async () => {
    setLoading(true);
    try {
      const res = await fetch(`https://picsum.photos/v2/list?page=${page}&limit=9`);
      const data = await res.json();
      // small intentional delay for smooth transition feel
      setTimeout(() => {
        setPhotos(data);
        setLoading(false);
      }, 400);
    } catch (err) {
      console.error("Error fetching photos:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPhotos();
  }, [page]);

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center px-6 py-12 bg-linear-to-br from-black via-zinc-900 to-black text-white overflow-hidden">

      {/* Glowing Animated Background */}
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,255,209,0.15),transparent_40%),radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.15),transparent_40%)] blur-3xl"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 12, repeat: Infinity }}
      ></motion.div>

      {/* Header */}
      <motion.h1
        className="text-4xl md:text-5xl font-bold mb-10 bg-linear-to-r from-cyan-400 via-blue-400 to-fuchsia-400 text-transparent bg-clip-text drop-shadow-lg"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        📸 React Gallery Pro
      </motion.h1>

      {/* Gallery */}
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loader"
            className="flex flex-col items-center justify-center py-20 text-gray-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="w-10 h-10 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mb-4"
              transition={{ repeat: Infinity, duration: 1 }}
            />
            <p className="text-lg">Loading beautiful moments...</p>
          </motion.div>
        ) : (
          <motion.div
            key="gallery"
            layout
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full max-w-6xl z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {photos.map((photo, index) => (
              <motion.div
                key={photo.id}
                className="group relative bg-white/5 rounded-2xl overflow-hidden border border-white/10 shadow-xl hover:shadow-cyan-400/20 transition-all duration-300 hover:scale-[1.03]"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.06, ease: "easeOut" }}
              >
                <motion.img
                  src={photo.download_url}
                  alt={photo.author}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute bottom-0 w-full bg-linear-to-t from-black/80 to-transparent p-4 text-center">
                  <h3 className="font-semibold text-lg text-white drop-shadow">
                    {photo.author}
                  </h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pagination */}
      <motion.div
        className="flex items-center justify-center gap-5 mt-12 z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
      >
        <button
          onClick={() => setPage(page > 1 ? page - 1 : 1)}
          className="px-6 py-2.5 rounded-lg bg-linear-to-r from-fuchsia-500 to-cyan-400 text-black font-semibold shadow-lg hover:shadow-cyan-500/40 hover:scale-105 transition"
        >
          Prev
        </button>

        <span className="text-gray-400 font-medium text-lg">Page {page} / 8</span>

        <button
          onClick={() => setPage(page < 8 ? page + 1 : 8)}
          className="px-6 py-2.5 rounded-lg bg-linear-to-r from-cyan-400 to-blue-500 text-black font-semibold shadow-lg hover:shadow-blue-500/40 hover:scale-105 transition"
        >
          Next
        </button>
      </motion.div>

      {/* Footer */}
      <motion.footer
        className="mt-16 text-center text-sm text-gray-400 z-10 backdrop-blur-lg bg-white/5 px-8 py-4 rounded-2xl border border-white/10 shadow-inner"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 1 }}
      >
        <p>
          “A modern glass-UI gallery that fuses elegance, interactivity, and seamless motion.” 🌌
        </p>
      </motion.footer>
    </div>
  );
}
