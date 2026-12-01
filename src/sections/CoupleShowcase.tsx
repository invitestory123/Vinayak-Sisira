import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { invite } from "@/config";

export default function CoupleShowcase() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24 px-6">
      <img
        src="./assets/bg-texture.png"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-55"
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 45%, rgba(246,185,59,0.18) 0%, rgba(224,71,106,0.07) 50%, transparent 78%)",
        }}
      />

      <div className="relative mx-auto max-w-xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="ornament-divider text-xl">❁</div>
          <h2 className="mt-4 font-script text-5xl sm:text-6xl text-gradient-gold">
            Together Forever
          </h2>
        </motion.div>

        {/* Couple Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="mt-10 mx-auto max-w-sm"
        >
          <div className="card-frame rounded-3xl p-3 sm:p-4">
            <div className="overflow-hidden rounded-2xl">
              <img
                src={invite.couplePhotoUrl}
                alt={`${invite.groomFirst} and ${invite.brideFirst}`}
                className="w-full aspect-[4/5] object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </div>
        </motion.div>

        {/* Sunflower Quote */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="mt-8 card-frame rounded-2xl px-6 py-7 sm:px-8"
        >
          <div className="mb-3 flex items-center justify-center gap-2 text-[hsl(var(--gold))]">
            <Sparkles size={16} />
          </div>
          <blockquote className="font-serif-body italic text-lg sm:text-xl leading-relaxed text-[hsl(var(--foreground)/0.9)]">
            &ldquo;{invite.coupleQuote}&rdquo;
          </blockquote>
          <p className="mt-4 font-caps text-[10px] sm:text-[11px] text-[hsl(var(--sindoor))]">
            {invite.groomFirst} &amp; {invite.brideFirst}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
