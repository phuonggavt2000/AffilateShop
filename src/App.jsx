import { useState } from "react";
import Carousel from "./components/Carousel.jsx";
import SaleSection from "./components/SaleSection.jsx";
import WhyUs from "./components/WhyUs.jsx";
import Footer from "./components/Footer.jsx";
import Reviews from "./components/Reviews.jsx";
import QualityCommitment from "./components/QualityCommitment.jsx";
import ProductDescription from "./components/ProductDescription.jsx";
import ProductOrderForm from "./components/ProductOrderForm.jsx";

// Carousel Img

const images = [
  "https://images.unsplash.com/photo-1521335629791-ce4aec67dd53?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1520975682031-c1e0f1e1fd8b?q=80&w=1200&auto=format&fit=crop",
];

// SaleSection

const options = {
  name: "SIÊU SALE GIẢM GIÁ",
  disc: "GIẢM 40%",
  desc: "Ưu đãi kết thúc sau",
  price: "500.000đ",
  discPrice: "299.000đ",
};

// WhyUs
const items = [
  {
    title: "Chất Liệu Dạ Kim Tuyến",
    desc: "Vải cotton 100% thoáng mát Vải cotton 100% thoáng máVải cotton 100% thoáng má",
    srImg:
      "https://readdy.ai/api/search-image?query=Close-up%20detailed%20view%20of%20premium%20dark%20gray%20corduroy%20fabric%20texture%20with%20ribbed%20pattern%2C%20soft%20material%20with%20hood%20detail%2C%20high%20quality%20textile%20showing%20fine%20stitching%20and%20fabric%20weave%2C%20professional%20product%20photography%20with%20clean%20background&width=400&height=300&seq=fabric1&orientation=landscape",
    srImgP:
      "https://w.ladicdn.com/s750x750/674492d33f305c0012e202d2/1-20250917034830-emtiu.png",
  },
  {
    title: "Chất Liệu Dạ Kim Tuyến",
    desc: "Vải cotton 100% thoáng mát Vải cotton 100% thoáng máVải cotton 100% thoáng má",
    srImg:
      "https://readdy.ai/api/search-image?query=Close-up%20detailed%20view%20of%20premium%20dark%20gray%20corduroy%20fabric%20texture%20with%20ribbed%20pattern%2C%20soft%20material%20with%20hood%20detail%2C%20high%20quality%20textile%20showing%20fine%20stitching%20and%20fabric%20weave%2C%20professional%20product%20photography%20with%20clean%20background&width=400&height=300&seq=fabric1&orientation=landscape",
  },
  {
    title: "Chất Liệu Dạ Kim Tuyến",
    desc: "Vải cotton 100% thoáng mát Vải cotton 100% thoáng máVải cotton 100% thoáng má",
    srImg:
      "https://readdy.ai/api/search-image?query=Close-up%20detailed%20view%20of%20premium%20dark%20gray%20corduroy%20fabric%20texture%20with%20ribbed%20pattern%2C%20soft%20material%20with%20hood%20detail%2C%20high%20quality%20textile%20showing%20fine%20stitching%20and%20fabric%20weave%2C%20professional%20product%20photography%20with%20clean%20background&width=400&height=300&seq=fabric1&orientation=landscape",
    srImgP:
      "https://w.ladicdn.com/s750x750/674492d33f305c0012e202d2/1-20250917034830-emtiu.png",
  },
  {
    title: "Chất Liệu Dạ Kim Tuyến",
    desc: "Vải cotton 100% thoáng mát Vải cotton 100% thoáng máVải cotton 100% thoáng má",
    srImg:
      "https://readdy.ai/api/search-image?query=Close-up%20detailed%20view%20of%20premium%20dark%20gray%20corduroy%20fabric%20texture%20with%20ribbed%20pattern%2C%20soft%20material%20with%20hood%20detail%2C%20high%20quality%20textile%20showing%20fine%20stitching%20and%20fabric%20weave%2C%20professional%20product%20photography%20with%20clean%20background&width=400&height=300&seq=fabric1&orientation=landscape",
  },
];

export default function App() {
  const [showOrder, setShowOrder] = useState(false);
  return (
    <div className="min-h-screen bg-slate-200 flex items-center justify-center font-[Open_Sans]">
      <main className="max-w-app mx-autospace-y-4 relative w-full">
        <header className="bg-gradient-to-r from-sky-400 to-blue-500 text-white sticky top-0 z-10">
          <div className="max-w-app mx-auto px-3 py-2 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3   bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
              <h1 class="text-3xl font-bold font-pacifico">FashionHub</h1>
            </div>

            <button
              onClick={() => setShowOrder(true)}
              className="rounded-full animate-scaleLoop px-6 py-2 font-extrabold text-white bg-gradient-to-r from-red-500 to-pink-500 ring-2 ring-yellow-300 shadow-[0_0_0_4px_rgba(255,221,0,0.35)]"
            >
              MUA NGAY
            </button>
          </div>
        </header>
        <Carousel photos={images} />
        <div className="px-4">
          <SaleSection data={options} onBuyNow={() => setShowOrder(true)} />
          <WhyUs data={items} />
          <ProductDescription />
          <Reviews />
          <QualityCommitment />
          <ProductOrderForm />
          <Footer />
        </div>
        {showOrder && (
          <div className="fixed inset-0 z-50">
            <div
              className="absolute inset-0 bg-black/60"
              onClick={() => setShowOrder(false)}
            />
            <div
              className="absolute inset-0 overflow-y-auto p-4 md:p-8 grid place-items-center"
              onClick={() => setShowOrder(false)}
            >
              <div
                className="relative w-full max-w-2xl rounded-2xl shadow-2xl bg-gradient-to-br from-sky-400 to-blue-500 pb-4"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  aria-label="Đóng"
                  onClick={() => setShowOrder(false)}
                  className="absolute -right-3 -top-3 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 grid place-items-center text-slate-700"
                >
                  ×
                </button>
                <div className="">
                  <ProductOrderForm />
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
