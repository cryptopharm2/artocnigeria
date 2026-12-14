import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { BLOG_POSTS } from '../data/catalog.js';
import ResilientImage from '../components/ResilientImage.jsx';

export default function BlogPage({ activePost, onSelectPost, onClearPost, onNavigateShop }) {
  if (activePost) {
    return (
      <div className="bg-[#F7F5F0] min-h-screen pt-28 md:pt-32 pb-24">
        <article className="w-[92%] max-w-3xl mx-auto">
          <button
            type="button"
            onClick={onClearPost}
            className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.12em] text-[#242424]/70 hover:text-[#242424] transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Beauty Insights</span>
          </button>

          <div className="flex items-center gap-2.5 text-[12px] text-[#606D5E]">
            <span>{activePost.category}</span>
            <span aria-hidden="true">·</span>
            <span>{activePost.date}</span>
            <span aria-hidden="true">·</span>
            <span>{activePost.readTime}</span>
          </div>

          <h1 className="mt-3 font-serif-brand text-3xl sm:text-5xl text-[#242424] leading-[1.12]">
            {activePost.title}
          </h1>

          <div className="mt-8 aspect-[16/10] rounded-[6px] overflow-hidden bg-[#E7DDD0]">
            <ResilientImage
              src={activePost.image}
              alt={activePost.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="mt-10 space-y-6 text-[16px] leading-[1.8] text-[#242424]/85">
            {activePost.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="mt-14 pt-8 border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-[14px] text-[#242424]/70">
              Explore essentials mentioned in this skincare guide.
            </p>
            <button
              type="button"
              onClick={onNavigateShop}
              className="inline-flex items-center gap-2 bg-[#242424] text-white text-[12px] uppercase tracking-[0.12em] px-6 py-3 rounded-[4px]"
            >
              <span>Shop Skincare</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="bg-[#F7F5F0] min-h-screen pt-28 md:pt-32 pb-24">
      <div className="w-[92%] max-w-[1320px] mx-auto">
        <div className="max-w-2xl pb-12 border-b border-black/10">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#606D5E]">BEAUTY INSIGHTS</p>
          <h1 className="mt-2 font-sans-body font-light text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] tracking-[-0.02em] text-[#242424]">
            Your source for better skin.
          </h1>
          <p className="mt-4 text-[14.5px] leading-relaxed text-[#242424]/70">
            Thoughtful skincare guidance, layering routines, and ingredient literacy from the ARTOC
            Nigeria Limited beauty desk.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              onClick={() => onSelectPost(post)}
              className="group cursor-pointer bg-white rounded-[6px] overflow-hidden border border-black/[0.05] flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden bg-[#EFECE5]">
                  <ResilientImage
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-[11px] text-[#606D5E]">
                    <span>{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="mt-2 font-serif-brand text-2xl text-[#242424] group-hover:text-[#606D5E] transition-colors leading-snug">
                    {post.title}
                  </h2>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#242424]/70">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 flex items-center justify-between text-[12px] uppercase tracking-[0.12em] font-medium text-[#242424]">
                <span>Read Guide</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
