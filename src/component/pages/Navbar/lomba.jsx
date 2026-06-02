import React from 'react';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import { ProductEvent } from '../assets/event/ProductEvent';
import { productData, responsive } from '../assets/event/data';

export const Lomba = () => {
  const products = productData.slice(0, 4).map(item => (
    <ProductEvent
      key={item.id}
      name={item.name}
      img={item.image}
      description={item.description}
    />
  ));

  return (
    <div className='slide-event'>
      <h1>Kompetisi</h1>
      <Carousel responsive={responsive}>
        {products}
      </Carousel>
      
        <div class="join">        
          <a href="/event" >DAFTAR SEKARANG</a>
        </div>
      
    </div>
  );
};
