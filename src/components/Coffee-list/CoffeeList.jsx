import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  X,
  Coffee as CoffeeIcon,
  SlidersHorizontal,
} from "lucide-react";
import CoffeeJS from "../data/Coffee";
import CoffeeItem from "../Coffee-Item/CoffeeItem";
import logo from "../img/icon.svg"; // Pastikan path ini benar

function CoffeeList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  // Ekstrak kategori unik dari data untuk tombol filter
  const categories = useMemo(() => {
    const allTags = CoffeeJS.flatMap((item) => item.deskriptions);
    const uniqueTags = [...new Set(allTags)];
    return ["All", ...uniqueTags];
  }, []);

  // Logika Filter Pencarian & Kategori
  const filteredCoffees = useMemo(() => {
    return CoffeeJS.filter((item) => {
      // Filter Kategori
      const matchCategory =
        activeCategory === "All" ||
        item.deskriptions.some(
          (d) => d.toLowerCase() === activeCategory.toLowerCase(),
        );

      // Filter Pencarian
      const matchSearch =
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.price.toString().includes(searchTerm);

      return matchCategory && matchSearch;
    });
  }, [searchTerm, activeCategory]);

  return (
    <div className="bg-zinc-50 min-h-screen font-poppins">
      {/* --- Header Section --- */}
      <div className="relative bg-white border-gray-100 border-b">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 max-w-7xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}>
            <div className="inline-flex justify-center items-center bg-amber-50 mb-6 p-4 rounded-full">
              <img src={logo} alt="Logo" className="w-12 h-12 object-contain" />
            </div>

            <h1 className="mb-3 font-extrabold text-gray-900 text-4xl md:text-5xl tracking-tight">
              Explore Our Menu
            </h1>
            <p className="mx-auto max-w-md text-gray-500 text-lg">
              Pilih kopi favoritmu dan nikmati hari yang menyenangkan.
            </p>
          </motion.div>
        </div>

        {/* --- Floating Search Bar --- */}
        <div className="-bottom-6 left-1/2 z-20 absolute px-4 w-full max-w-xl -translate-x-1/2">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="relative flex items-center bg-white shadow-lg p-2 pl-6 border border-gray-100 rounded-full focus-within:ring-2 focus-within:ring-gray-900 transition-all">
            <Search className="mr-3 text-gray-400" size={20} />
            <input
              type="text"
              className="flex-grow bg-transparent outline-none font-medium text-gray-700 placeholder-gray-400"
              placeholder="Cari nama atau harga..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="hover:bg-gray-100 p-2 rounded-full transition-colors">
                <X size={18} className="text-gray-500" />
              </button>
            )}
            <button className="hidden sm:flex items-center gap-2 bg-gray-900 hover:bg-gray-800 ml-2 px-5 py-2.5 rounded-full font-semibold text-white text-sm transition-colors">
              <SlidersHorizontal size={16} />
              Filter
            </button>
          </motion.div>
        </div>
      </div>

      {/* --- Main Content --- */}
      <div className="mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 max-w-7xl">
        {/* --- Category Filters --- */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? "bg-gray-900 text-white shadow-md"
                  : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
              }`}>
              {category}
            </button>
          ))}
        </motion.div>

        {/* --- Grid List --- */}
        <AnimatePresence mode="wait">
          {filteredCoffees.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex flex-col justify-center items-center py-20 text-center">
              <div className="bg-gray-100 mb-6 p-6 rounded-full">
                <CoffeeIcon size={40} className="text-gray-300" />
              </div>
              <h2 className="mb-2 font-bold text-gray-800 text-2xl">
                Oops! Tidak ditemukan
              </h2>
              <p className="max-w-xs text-gray-500">
                Coba ubah kata kunci pencarian atau pilih kategori lain.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="justify-items-center gap-x-6 gap-y-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredCoffees.map((coffee, index) => (
                <motion.div
                  key={coffee.id || index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }} // Stagger effect
                >
                  <CoffeeItem coffee={coffee} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default CoffeeList;
