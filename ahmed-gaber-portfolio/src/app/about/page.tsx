"use client";

import { motion } from "framer-motion";

const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "demo";
const profileImageUrl = `https://res.cloudinary.com/${cloudName}/image/upload/w_400,h_400,c_fill/samples/people/smiling-man.jpg`;

export default function AboutPage() {
  return (
    <section className="py-20 container mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center gap-12">
        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/3"
        >
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <img
              src={profileImageUrl}
              alt="أحمد جابر"
              className="w-full h-auto object-cover"
            />
          </div>
        </motion.div>

        {/* Bio Content */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full md:w-2/3"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-6">عني</h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            أنا أحمد جابر، مصور وفيديوغرافر محترف مع أكثر من 10 سنوات من الخبرة في مجال التصوير. أتخصص في تصوير الطبيعة، الفعاليات، والبورتريه. أهدف دائماً لالتقاط اللحظات الفريدة التي تحكي قصة وتترك أثراً.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            استخدم أحدث المعدات والتقنيات لضمان تقديم أعمال بجودة عالية، وأسعى دائماً لتطوير مهاراتي لمواكبة كل ما هو جديد في عالم التصوير والفيديو.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mb-4">مهاراتي</h2>
          <div className="flex flex-wrap gap-3">
            {["تصوير طبيعي", "تصوير فعاليات", "تصوير بورتريه", "مونتاج فيديو", "تحرير صور", "إضاءة احترافية"].map((skill) => (
              <span key={skill} className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
