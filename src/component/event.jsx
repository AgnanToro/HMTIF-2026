import React from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
// import { ProductEvent } from '../assets/event/ProductEvent';
import { productData, responsive } from "../assets/event/data";

export const Event = () => {
  const products = productData
    .slice(0, 4)
    .map((item) => (
      <ProductEvent
        key={item.id}
        name={item.name}
        img={item.image}
        description={item.description}
      />
    ));

  return (
    <div className="slide-event">
      <div>
        {productData.map((item) => (
          <ProductEvent
            key={item.id}
            name={item.name}
            img={item.image}
            description={item.description}
          />
        ))}
      </div>
    </div>
  );
};
