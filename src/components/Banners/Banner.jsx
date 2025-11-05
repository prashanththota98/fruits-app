import React from "react";
import { motion, spring } from "framer-motion";
import BannerPng from "../../assets/fruits-splash.png";
import { FadeLeft, FadeUp } from "../../utitlity/animation";

const Banner = () => {
  return (
    <section className="bg-secondary/10">
      <div className="container grid grid-cols-1 md:grid-cols-2 space-y-6 md:space-y-0 py-14">
        <div className="flex justify-center items-center">
          <motion.img
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
            viewport={{ once: true }}
            src={BannerPng}
            alt=""
            className="w-[300px] md:max-w-[400px] h-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-center">
          <div className="text-center md:text-left space-y-4 lg:max-w-[400px]">
            <motion.h1
              variants={FadeUp(0.5)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5 }}
              className="text-3xl uppercase font-bold lg:text-4xl"
            >
              Brand Info
            </motion.h1>
            <motion.p
              variants={FadeUp(0.7)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.7 }}
            >
              jnkjhdhedj hbhihwwjojejwoe jhuih u3hiue23e kjhiuheiqe uhiuhi3k2
              kjhiuwhieuhqwuehkwheq kjhiuhiuhewwe{" "}
            </motion.p>
            <motion.p
              variants={FadeUp(0.9)}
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
