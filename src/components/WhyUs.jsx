export default function WhyUs({ data = [] }) {
  return (
    <section className="text-black rounded-2xl py-2 flex items-center justify-center  ">
      <div className=" w-full">
        {data.map((it) => (
          <div key={it.title} className="rounded-xl pt-4  text-center ">
            <h2 className="text-[25px] font-bold italic leading-[1.6] text-blue-800 mb-1">
              {it.title}
            </h2>

            <p className="text-black leading-[1.6] font-medium text-sm text-slate-700 mb-3">
              {it.desc}
            </p>

            {/* Nếu có srImgP → hiển thị 2 ảnh */}
            {it.srImgP ? (
              <>
                <img
                  src={it.srImg}
                  alt={`${it.title}-1`}
                  className="w-full h-48 object-cover object-top rounded-t-lg mb-2"
                />
                <img
                  src={it.srImgP}
                  alt={`${it.title}-2`}
                  className="w-full h-48 object-cover object-top rounded-b-lg mt-2"
                />
              </>
            ) : (
              // Nếu không có srImgP → chỉ hiển thị 1 ảnh, bo tròn đều
              <img
                src={it.srImg}
                alt={`${it.title}`}
                className="w-full h-48 object-cover object-top rounded-lg mb-2"
              />
            )}
          </div>
        ))}
        <img
          src="https://w.ladicdn.com/s750x600/674492d33f305c0012e202d2/chatgpt-image-11_15_38-10-thg-8-2025-20250810083831-0lvca.png"
          alt="{`${it.title}`}"
          className="w-full h-full object-cover object-top rounded-lg mb-2 mt-8"
        />
      </div>
    </section>
  );
}
