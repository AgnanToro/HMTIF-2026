import { useEffect } from "react";
import { FaArrowLeft } from "react-icons/fa6";
import { Product } from "../../../assets/structure/product";
import { productData2 } from "../../../assets/structure/data2";
import { Footer } from "../../footer";

export const StructurePage2 = () => {
  // Scroll ke atas saat komponen di-mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <div className="struckture-page">
        {/* Tombol Back */}
        <div className="structure-btn-back container">
          <a href="/">
            <FaArrowLeft />
          </a>
        </div>

        {/* Judul Halaman */}
        <div className="struckture-title">
          <h2>Struktur Kepengurusan HM TIF 2024 - 2025</h2>
        </div>

        {/* Tampilkan data produk */}
        <div className="structure-list container">
          {productData2.map((item) => (
            <Product
              key={item.id}
              name={item.name}
              img={item.image}
              job={item.job}
            />
          ))}
        </div>
      </div>
      <div>
        <Footer />
      </div>
    </>
  );
};
