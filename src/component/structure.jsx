import "/src/App.css";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { Product } from "../assets/structure/product";
import { productData2, responsive } from "../assets/structure/data2";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { Link } from "react-router-dom";

export const Structure = () => {
  const product = productData2
    .slice(0, 4)
    .map((item) => (
      <Product key={item.id} name={item.name} img={item.image} job={item.job} />
    ));

  return (
    <div className="struktur">
      <div className="struktur-kepengurusan container">
        <h1>Struktur Kepengurusan HM-TIF Periode 2026</h1>
        <Carousel responsive={responsive}>{product}</Carousel>
        <div className="all-profile">
          <Link to="/StructurePage2">
            Lihat Selengkapnya <FaArrowUpRightFromSquare />
          </Link>
        </div>
      </div>
    </div>
  );
};
