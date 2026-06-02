import "../../../App.css";
import { Footer } from "../../footer";
export const VisiMisi = () => {
  return (
    <div>
      <div className="visi-misi-container">
        <div className="card_VM">
          <h3>VISI</h3>
          <p>
            Menjadikan Himpunan Mahasiswa Teknik Informatika sebagai Organisasi yang inovatif, adaptif, progresif dalam mendukung pengembangan Mahasiswa Teknik Informatika yang unggul dan mampu berkontribusi positif di industri Digital Global.
          </p>
        </div>
        <div className="card_VM">
          <h3>MISI</h3>
          {/* <p>
            Menyelenggarakan pendidikan dalam bidang teknik informatika untuk
            menghasilkan lulusan yang mampu beradaptasi dengan perkembangan
            IPTEK dan industri dengan tetap berlandaskan nilai-nilai Islam.
          </p> */}
          <p>
            Mengoptimalkan Organisasi dan Kolaborasi Mengoptimalkan Teknologi untuk Pengembangan Mahasiswa,Masyarakat, dan Lingkungan. Menciptakan Sinergitas, Mengembangkan Etika, dan Kesadaran Tanggung Jawab. Membangun Budaya Suportif dan Inklusif.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
};
