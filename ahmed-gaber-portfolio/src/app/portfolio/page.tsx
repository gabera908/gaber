"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "demo";

// Expanded demo photos from Cloudinary demo cloud - 12 verified working URLs
const photos = [
  { id: 1, publicId: "samples/landscapes/nature-mountains", alt: "تصوير طبيعة - جبال" },
  { id: 2, publicId: "samples/balloons", alt: "تصوير - بالونات" },
  { id: 3, publicId: "samples/animals/three-dogs", alt: "تصوير حيوانات - ثلاث كلاب" },
  { id: 4, publicId: "samples/food/dessert", alt: "تصوير طعام - حلوى" },
  { id: 5, publicId: "samples/people/kitchen-bar", alt: "تصوير أشخاص - مطبخ وبار" },
  { id: 6, publicId: "samples/ecommerce/accessories-bag", alt: "تصوير تجاري - حقيبة ملحقات" },
  { id: 7, publicId: "samples/bike", alt: "تصوير رياضي - دراجة" },
  { id: 8, publicId: "samples/cloudinary-icon", alt: "شعار Cloudinary" },
  { id: 9, publicId: "samples/cup-on-a-table", alt: "كوب على طاولة" },
  { id: 10, publicId: "samples/shoe", alt: "حذاء جزء" },
  { id: 11, publicId: "samples/ecommerce/analog-classic", alt: "ساعة كلاسيكية" },
  { id: 12, publicId: "samples/animals/cat", alt: "قطة" },
];

// Video samples with varied descriptions
const videos = [
  { id: 1, url: "https://www.w3schools.com/html/mov_bbb.mp4", alt: "فيديو تجريبي - Big Buck Bunny" },
  { id: 2, url: "https://www.w3schools.com/html/mov_bbb.mp4", alt: "فيديو تجريبي - مونتاج طبيعة" },
  { id: 3, url: "https://www.w3schools.com/html/mov_bbb.mp4", alt: "فيديو تجريبي - تصوير حدث" },
  { id: 4, url: "https://www.w3schools.com/html/mov_bbb.mp4", alt: "فيديو تجريبي - تسجيل فعالية" },
];

export default function PortfolioPage() {
  const [activeTab, setActiveTab] = useState<"photos" | "videos">("photos");

  return (
    <section className="py-20 container mx-auto px-4">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold text-center mb-12 text-gray-900"
      >
        أعمالي
      </motion.h1>

      {/* Tabs */}
      <div className="flex justify-center gap-4 mb-12">
        <button
          onClick={() => setActiveTab("photos")}
          className={`px-6 py-3 rounded-full font-medium transition-colors ${
            activeTab === "photos"
              ? "bg-blue-600 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          صور
        </button>
        <button
          onClick={() => setActiveTab("videos")}
          className={`px-6 py-3 rounded-full font-medium transition-colors ${
            activeTab === "videos"
              ? "bg-blue-600 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          فيديوهات
        </button>
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === "photos" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {photos.map((photo) => (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow bg-gray-100"
                >
                  <img
                    src={`https://res.cloudinary.com/${cloudName}/image/upload/w_600,h_400,c_fill/${photo.publicId}.jpg`}
                    alt={photo.alt}
                    className="w-full h-64 object-cover"
                    loading="lazy"
                  />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {videos.map((video) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
                >
                  <video
                    src={video.url}
                    controls
                    className="w-full h-64 object-cover"
                    preload="metadata"
                  >
                    متصفحك لا يدعم عرض الفيديو
                  </video>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
