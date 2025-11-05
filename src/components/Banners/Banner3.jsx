import React from "react";
import { motion, spring } from "framer-motion";
import BannerPng from "../../assets/banner-bg.jpg";
import { FadeLeft, FadeUp } from "../../utitlity/animation";

const bgStyle = {
  backgroundImage: `url(${BannerPng})`,
  backgroundPosition: "center",
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
};

const Banner = () => {
  return (
    <section className="container">
      <div
        style={bgStyle}
        className="container grid grid-cols-1 md:grid-cols-2 space-y-6 md:space-y-0 rounded-xl py-14"
      >
        <div></div>
        <div className="flex flex-col justify-center">
          <div className="text-center md:text-left space-y-4 lg:max-w-[400px]">
            <motion.h1
              variants={FadeLeft(0.5)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5 }}
              className="text-3xl uppercase font-bold lg:text-4xl"
            >
              Brand Info
            </motion.h1>
            <motion.p
              variants={FadeLeft(0.7)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.7 }}
            >
              jnkjhdhedj hbhihwwjojejwoe jhuih u3hiue23e kjhiuheiqe uhiuhi3k2
              kjhiuwhieuhqwuehkwheq kjhiuhiuhewwe{" "}
            </motion.p>
            <motion.p
              variants={FadeLeft(0.9)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.9 }}
            >
              bhbihfiueh dheyuegyqe jhbfiuqhri3r kjkniuehf j krjhr uhjf uhriun
              rfrn rree ij ijimjhre jre jre{" "}
            </motion.p>
            <motion.div
              variants={FadeLeft(1.1)}
              initial="hidden"
              animate="visible"
              transition={{ duration: 1, delay: 1 }}
              className="flex justify-center md:justify-start"
            >
              <button className="primary-btn">Order Now</button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
