import { Route, Routes } from 'react-router-dom';
import './App.css';
import { Navbar } from './component/Navbar';
import { Beranda, Tentang, Program, Kontak } from './component/pages/Navbar';
import { StructurePage } from './component/pages/struktur/StructurePage';
import { StructurePage2 } from './component/pages/struktur/StructurePage2';
import { ProkerPage } from './component/pages/Proker/ProkerPage';
import { VisiMisi } from './component/pages/Navbar/visiMisi';
import { ProductEvent } from './assets/event/productEvent';
// import { EventPage } from './component/pages/event/eventPage';
// import { Event } from './component/event';
// import { ProductEvent } from './assets/event/ProductEvent';

function App() {
    return (
        <div className='App'>
            <Navbar />
            <main> {/* Menggunakan elemen main untuk konten utama */}
                <Routes>
                    <Route path="/" element={<Beranda />} />
                    <Route path="/tentang/sejarah" element={<Tentang />} />
                    <Route path="/tentang/visi-misi" element={<VisiMisi />} />
                    <Route path="/event" element={<ProductEvent />} />
                    <Route path="/program" element={<Program />} />
                    {/* <Route path="/pendaftaran" element={<Pendaftaran />} /> */}
                    <Route path="/kontak" element={<Kontak />} />
                    <Route path="/structurepage" element={<StructurePage />} />
                    <Route path="/StructurePage2" element={<StructurePage2 />} />
                    <Route path="/prokerpage/:id" element={<ProkerPage />} />
                    <Route path="*" element={null} />
                </Routes>
            </main>
        </div>
    );
}

export default App;
