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
    id: 4,
    image: "/assets/img/event/semnas.webp",
    name: "Seminar Nasional",
    description:
      "Seminar nasional dengan tema AI dan peluang di era digital bersama para narasumber inspiratif.",
    link: "https://docs.google.com/forms/d/e/1FAIpQLSfSR8Qoif_IDPM3sxNf87ttUHSiMG0crQjVerKD1HXQXqD9ug/viewform",
    status: "open",
  }, 

  {
    id: 1,
    image: "/assets/img/event/infinitera1.webp",
    name: "Web Development dan UI/UX Design ",
    description:
      "Kompetisi Web Development dan UI/UX Design yang menjadi wadah bagi peserta untuk menciptakan ide kreatif serta inovasi digital.",
    link: "https://forms.gle/pGwpCyfLuxfpKEHKA",
    status: "closed",
  },

  {
  id: 2,
  image: "/assets/img/event/pes.webp",
  name: "PES e-Football",
     description:
  "Kompetisi game sepak bola analog yang dimainkan oleh 2 orang.",
  link: "https://forms.gle/2uVrwdvLdB2QuEAA8",
  status: "closed",
  },

 

  {
    id: 3,
    image: "/assets/img/event/pelatihan1.webp",
    name: "Pelatihan Mahasiswa",
    description:
      "Pelatihan yang diadakan untuk meningkatkan skill mahasiswa Teknik Informatika.",
    link: "https://forms.gle/xnszj2JyzXq3trE49",
    status: "closed",
  }, 
  ];


  //{
  //id: 4,
  //image: "/assets/img/event/web.jpg",
  //name: "Web Prog & UIUX Desain",
  // description: "Kompetisi pengembangan website dan desain antarmuka.",
  // link: "https://forms.gle/oEoXzUy3KQ89C6CN8",
  //},



// 2. Komponen untuk tiap produk
const ProductList = ({ name, img, description, link, status }) => {
  return (
    <div className="pro-e">
      <div className="product-e">
        <div className="product-event">
          <img src={img || "/default-image.jpg"} alt={name} />
          <h2>{name}</h2>
          <p>{description}</p>

          {status === "open" ? (
            <a href={link} target="_blank" rel="noopener noreferrer">
              Daftar Sekarang
            </a>
          ) : (
            <span className="product-event-closed">
              Pendaftaran telah ditutup
            </span>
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
  status: PropTypes.string.isRequired,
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
            status={item.status}
          />
        ))}
      </div>
      <Footer />
    </div>
  );
};
