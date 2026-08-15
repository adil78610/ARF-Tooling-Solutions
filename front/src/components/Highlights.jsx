// components/Highlights.jsx
const Highlights = () => (
  <section className="py-20 px-10 bg-gray-50">
    <FadeInUp>
      <h2 className="text-4xl font-bold mb-10 text-center">Our Highlights</h2>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="p-6 bg-white shadow-lg rounded-xl">300+ Projects Done</div>
        <div className="p-6 bg-white shadow-lg rounded-xl">Expert Designers</div>
        <div className="p-6 bg-white shadow-lg rounded-xl">Premium Materials</div>
      </div>
    </FadeInUp>
  </section>
);

Highlights