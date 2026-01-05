import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const about = () => {
  return (
    <div className="bg-white text-gray-800 px-6 py-12 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-6 text-center">About Us</h1>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">Rooted in Nature. Elevated by Integrity.</h2>
        <p className="leading-relaxed">
          At <strong>Belle Écorce</strong>, we believe skincare should be more than just a routine—it should be a reflection of your values, your confidence, and your connection to the world around you.
        </p>
        <p className="mt-4 leading-relaxed">
          Our name, which means “Beautiful Bark” in French, speaks to our philosophy: beauty that’s grounded, resilient, and born from nature’s quiet strength. We craft each product with intention, blending powerful plant-based ingredients with modern formulation science to deliver effective, ethical skincare for all.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">Our Promise</h2>
        <ul className="list-disc list-inside space-y-2">
          <li><strong>100% Vegan</strong></li>
          <li><strong>Cruelty-Free & Never Tested on Animals</strong></li>
          <li><strong>Responsibly Sourced Ingredients</strong></li>
          <li><strong>No Harsh Chemicals or Toxins</strong></li>
        </ul>
        <p className="mt-4 leading-relaxed">
          Our formulations are developed with care, transparency, and respect—for your skin, for animals, and for the planet.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">Skincare for All</h2>
        <p className="leading-relaxed">
          Belle Écorce is for everyone—every skin type, every background, every moment in your skincare journey. We believe in accessibility without compromise, and we strive to create products that feel as good on your conscience as they do on your skin.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Global Vision. Local Care.</h2>
        <p className="leading-relaxed">
          Though our reach is growing around the world, we remain rooted in small-batch craftsmanship, quality control, and a deep love for the art of skincare. Every product is made with the intention to nurture, protect, and empower.
        </p>
      </section>

      <p className="mt-10 text-center text-lg italic">
        Belle Écorce—where beauty begins with authenticity and flourishes with care.
      </p>

    </div>
  );
};

export default about;
