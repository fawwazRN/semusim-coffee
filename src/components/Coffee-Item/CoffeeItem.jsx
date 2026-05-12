import { motion } from "framer-motion";
import { Star, ShoppingCart, Flame } from "lucide-react";
import { colours } from "../data/Colours";

function CoffeeItem({ coffee }) {
  // Variants untuk animasi stagger (muncul satu per satu saat dimuat)
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  // Mock data tambahan untuk fitur (bisa dihapus nanti jika data asli sudah ada)
  const rating = coffee.rating || (Math.random() * (5 - 4.2) + 4.2).toFixed(1);
  const isPopular = coffee.popular || rating >= 4.7;

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ y: -5 }}
      className="group relative flex flex-col bg-white shadow-sm hover:shadow-xl border border-gray-100/80 rounded-3xl w-full max-w-[340px] h-full overflow-hidden transition-all duration-500">
      {/* --- Image Section --- */}
      <div className="relative bg-gray-50 w-full h-52 overflow-hidden">
        <motion.img
          src={coffee.img}
          alt={coffee.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />

        {/* Overlay Gradient subtle untuk kedalaman */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Badge Popular / Best Seller */}
        {isPopular && (
          <div className="top-4 left-4 absolute flex items-center gap-1.5 bg-white/90 shadow-sm backdrop-blur-sm px-3 py-1.5 border border-gray-100 rounded-full font-bold text-gray-800 text-xs">
            <Flame size={14} className="text-orange-500" />
            <span>Best Seller</span>
          </div>
        )}
      </div>

      {/* --- Content Section --- */}
      <div className="flex flex-col flex-grow gap-3 p-5">
        {/* Header: Tags & Rating */}
        <div className="flex justify-between items-start gap-2">
          <div className="flex flex-wrap flex-1 gap-1.5">
            {coffee.deskriptions.slice(0, 2).map((item, index) => (
              <span
                key={index}
                className="px-2.5 py-1 rounded-full font-semibold text-[10px] text-gray-700 uppercase tracking-wide"
                style={{
                  backgroundColor: colours[item.toLowerCase()] || "#F3F4F6",
                  // Sedikit penyesuaian warna teks jika background gelap (opsional)
                  color:
                    colours[item.toLowerCase()] === "#000" ? "#fff" : "#374151",
                }}>
                {item}
              </span>
            ))}
          </div>

          {/* Rating Component */}
          <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-md shrink-0">
            <Star size={12} className="fill-amber-500 text-amber-500" />
            <span className="font-bold text-amber-800 text-xs">{rating}</span>
          </div>
        </div>

        {/* Title & Description */}
        <div className="flex-grow">
          <h1 className="mb-1.5 font-extrabold text-gray-900 text-xl leading-tight tracking-tight">
            {coffee.name}
          </h1>
          <p className="text-gray-500 text-sm line-clamp-2 leading-relaxed">
            {coffee.deskripsiPanjang}
          </p>
        </div>

        {/* Footer: Price & CTA */}
        <div className="flex justify-between items-center mt-2 pt-4 border-gray-100 border-t">
          <div>
            <span className="block font-medium text-gray-400 text-xs">
              Harga
            </span>
            <div className="flex items-baseline gap-0.5">
              <span className="font-black text-gray-900 text-2xl tracking-tight">
                {coffee.price}
              </span>
              <span className="font-medium text-gray-400 text-sm">K</span>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group/btn flex items-center gap-2 bg-gray-900 hover:bg-gray-800 active:bg-gray-950 shadow-md hover:shadow-lg px-5 py-2.5 rounded-xl font-semibold text-white text-sm transition-colors">
            <ShoppingCart
              size={16}
              className="transition-transform group-hover/btn:translate-x-0.5"
            />
            <span>Beli</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export default CoffeeItem;
