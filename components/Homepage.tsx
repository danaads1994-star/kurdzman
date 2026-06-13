export default function Homepage() {
  return (
    <main className="max-w-7xl mx-auto px-4 md:px-8 py-12">

      <section className="grid md:grid-cols-2 gap-10 items-center">

        {/* Image */}

        <div className="flex justify-center">
   <img
  src="https://i.ibb.co/RkMK2ZTn/story.png"
  alt="چیرۆک"
  className="w-full max-w-md rounded-3xl floating"
/>
        </div>

        {/* Text */}

        <div className="text-right">

          <h2 className="text-3xl md:text-4xl font-bold text-yellow-400 mb-6">
            فێربوونی زمان بە ڕێگەی چیرۆک
          </h2>

          <p className="text-slate-300 leading-9 text-lg">
            یەکێک لە باشترین ڕێگاکانی فێربوونی زمان خوێندنەوەی چیرۆکە.
            ئێمە بە شێوازێکی مۆدێرن ئەو کارەمان ئاسانتر کردووە و تۆی
            فێرخواز دەتوانیت خوێنەری چیرۆکەکان ببیت بەو زمانەی کە
            ئارەزووی فێربوونی دەکەیت.

            <br />
            <br />

            وە لە هەمان کاتدا پەنجە لەسەر هەر ووشەیەکی چیرۆکەکە
            دابنێیت، ماناکەی پێشان دەدرێت و بە ئاسانی دەتوانیت
            فێربوونی ووشە نوێیەکان بکەیت.
          </p>

        </div>

      </section>

    </main>
  );
}