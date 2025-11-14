import React from "react";
import f1 from "../image/1.jpg";
import f2 from "../image/2.jpg";
import f3 from "../image/3.jpg";
import f4 from "../image/4.jpg";
import f5 from "../image/5.jpg";
import f6 from "../image/6.jpg";
import f7 from "../image/7.jpg";
import f8 from "../image/8.jpg";
import f9 from "../image/9.jpg";
import f10 from "../image/10.jpg";
import f11 from "../image/11.jpg";
import f12 from "../image/12.jpg";
import f13 from "../image/13.jpg";
import f14 from "../image/14.jpg";

const Shop = () => {
  const flowers = [
    { name: "Esencia Romántica", price: "$124.95", img: f1 },
    { name: "Brisa Primaveral", price: "$105.95", img: f4 },
    { name: "Jardín Encantado", price: "$105.95", img: f2 },
    { name: "Esencia Romántica", price: "$124.95", img: f7 },
    { name: "Esencia Romántica", price: "$124.95", img: f8 },
    { name: "Elegancia Floral1", price: "$124.95", img: f9 },
    { name: "Elegancia Floral", price: "$124.95", img: f5 },
    { name: "Aroma del Paraíso2", price: "$105.95", img: f10 },
    { name: "Aroma del Paraíso", price: "$105.95", img: f6 },
    { name: "Esencia Romántica3", price: "$124.95", img: f11 },
    { name: "Esencia Romántica4", price: "$124.95", img: f12 },
    { name: "Elegancia Floral1", price: "$124.95", img: f13 },
    { name: "Dulce Encanto", price: "$140.95", img: f3 },
    { name: "Aroma del Paraíso2", price: "$105.95", img: f14 },
  ];
  return (
    <>
      <section className="shop-hero">
        <div className="shop-hero-card">
          {/* <p className="shop-tag">Boutique Collection</p> */}
          <h2>Where Elegance Meets Thoughtful Gifting</h2>
          <p>
            At The Gifting Aura, we believe gifting is an art. Every hamper is
            carefully designed, handpicked, and beautifully packaged to create a
            memorable experience for your loved ones. We blend luxury,
            creativity, and a personal touch to craft gifts that go beyond
            ordinary. Whether it’s a festive celebration, corporate gesture, or
            personal surprise, our hampers speak the language of love,
            thoughtfulness, and joy
          </p>
          <div className="shop-meta">
            <span>Gifting With Grace</span>
            <span>Wrapped in Elegance</span>
            <span>Moments of Luxury</span>
          </div>
        </div>
      </section>

      <section className="product-main">
        <div className="product-content">
          <div className="product-icon"></div>
          <h1>THE GIFTING AURA</h1>
          <p className="tagline-content">
            EXPRESA TUS SENTIMIENTOS CON UN LINDO DETALLE
          </p>
          {/* <p className="discount">20% DE DESCUENTO TODOS LOS MARTES</p> */}
        </div>
      </section>

      <section className="products" id="shop">
        <div className="grid">
          {flowers.map((f, i) => (
            <div key={i} className="product-card">
              <div className="circle">
                <img src={f.img} alt={f.name} />
              </div>
              <h3>{f.name}</h3>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Shop;
