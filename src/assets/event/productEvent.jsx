import PropTypes from "prop-types";
import { Footer } from "../../component/footer";

// 1. Data produk langsung di dalam file
const productData = [
  //{
  // id: 1,
  //image: "/assets/img/event/Pamflet sm.png",
  //name: "Seminar Nasional",
  //description:
  //"Forum berbagi wawasan dan inovasi AI serta ilustrasi digital bersama praktisi dan ahli.",
  // link: "https://forms.gle/Jk2zXmnbacthm4U3A",
  //},
  {
    id: 2,
    image: "/assets/img/event/pelatihan1.webp",
    name: "Pelatihan Mahasiswa",
    description:
      "Pelatihan yang diadakan untuk meningkatkan skill mahasiswa Teknik Informatika.",
    link: "https://forms.gle/xnszj2JyzXq3trE49",
  },
  

  //{
  //id: 4,
  //image: "/assets/img/event/web.jpg",
  //name: "Web Prog & UIUX Desain",
  // description: "Kompetisi pengembangan website dan desain antarmuka.",
  // link: "https://forms.gle/oEoXzUy3KQ89C6CN8",
  //},
  //{
  //id: 5,
  //image: "/assets/img/event/pes.jpg",
  //name: "PES e-Football",
  // description:
  // "Kompetisi game sepak bola analog yang dimainkan oleh 2 orang.",
  // link: "https://forms.gle/zHqGnA9AeUrqyuux6",
  //},
];

// 2. Komponen untuk tiap produk
const ProductList = ({ name, img, description, link }) => {
  return (
    <div className="pro-e">
      <div className="product-e">
        <div className="product-event">
          <img src={img || "/default-image.jpg"} alt={name} width="25%" />
          <h2>{name}</h2>
          <p>{description}</p>
          {link ? (
            <a href={link} target="_blank" rel="noopener noreferrer">
              Daftar Sekarang
            </a>
          ) : (
            <span style={{ color: "red" }}>Pendaftaran telah di tutup</span>
          )}
        </div>
      </div>
    </div>
  );
};

ProductList.propTypes = {
  name: PropTypes.string.isRequired,
  img: PropTypes.string,
  description: PropTypes.string.isRequired,
  link: PropTypes.string,
};

// 3. Komponen utama untuk render semua produk
export const ProductEvent = () => {
  const isSingle = productData.length === 1;

  return (
    <div className="jumpak">
      <h1>Event HM-TIF Unissula</h1>
      <div className={`jumkap${isSingle ? " jumkap-single" : ""}`}>
        {productData.map((item) => (
          <ProductList
            key={item.id}
            name={item.name}
            img={item.image}
            description={item.description}
            link={item.link}
          />
        ))}
      </div>
      <Footer />
    </div>
  );
};
