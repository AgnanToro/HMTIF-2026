import { productData } from "./data";
import { ProductEvent } from "./productEvent";

export const ListProductEvent = () => {
  return (
    <div className="list-product-event">
      <h2>Daftar Event Kompetisi</h2>
      {productData.slice(0, 4).map((item) => (
        <ProductEvent
          key={item.id}
          name={item.name}
          img={item.image}
          description={item.description}
          link={item.link} // <== penting agar tidak undefined
        />
      ))}
    </div>
  );
};
