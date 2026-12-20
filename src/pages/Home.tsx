import React from "react";
import Hero from "../components/hero/Hero";
import TrustIndicators from "../components/trust/TrustIndicators";
import CategoriesSection from "../components/categories/CategoriesSection";
import CuratedCollectionsSection from "../components/collections/CuratedCollectionsSection";
import BrandSection from "../components/brand/BrandSection";
import GallerySection from "../components/gallery/GallerySection";
import SignatureShowcaseStrip from "../components/collections/SignatureShowcaseStrip";

export default function Home() {

  return (
    <>
      {/* 0. Signature Collection Showcase Grid (4x2) */}
      <SignatureShowcaseStrip />

      {/* 1. Stunning Bridal Jewellery Hero Banner */}
      <Hero />

      {/* 2. Trust Indicators (Quality assurance, secure payments, easy returns) */}
      {/* <TrustIndicators /> */}

      {/* 3. Category Cards with Traditional Indian Jewellery Photography */}
      <CategoriesSection />

      {/* 4. Curated Collections: Bridal Collections, Festival Collections, Best Sellers with Direct Reservation & Virtual Try-On */}
      {/* <CuratedCollectionsSection /> */}

      {/* 5. Heritage and Craftsmanship Story Section */}
      <BrandSection />

      {/* 6. Visual Treasury Gallery Section */}
      <GallerySection />
    </>
  );
}