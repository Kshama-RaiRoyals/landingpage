import { FaTruck, FaUndo, FaLock } from "react-icons/fa";

const WhyChooseUs = () => {
  return (
    <section className="w-full py-16 px-6">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-sky-500">Why choose us?</h2>
        <p className="text-gray-600 mt-2">
          Products and components delivered to your home
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">

        {/* CARD 1 */}
        <div className="bg-gray-50 rounded-2xl p-10 shadow-sm border flex flex-col items-center text-center hover:shadow-md transition">
          <FaTruck className="text-sky-500 text-5xl mb-4" />
          <h3 className="text-xl font-semibold mb-2">Free shipping</h3>
          <p className="text-gray-600 leading-relaxed">
            Enjoy Order in a hand using the freshness of groceries.
          </p>
        </div>

        {/* CARD 2 */}
        <div className="bg-gray-50 rounded-2xl p-10 shadow-sm border flex flex-col items-center text-center hover:shadow-md transition">
          <FaUndo className="text-sky-500 text-5xl mb-4" />
          <h3 className="text-xl font-semibold mb-2">15 days returns</h3>
          <p className="text-gray-600 leading-relaxed">
            Order in a handy way using the freshness of the groceries.
          </p>
        </div>

        {/* CARD 3 */}
        <div className="bg-gray-50 rounded-2xl p-10 shadow-sm border flex flex-col items-center text-center hover:shadow-md transition">
          <FaLock className="text-sky-500 text-5xl mb-4" />
          <h3 className="text-xl font-semibold mb-2">Secure checkout</h3>
          <p className="text-gray-600 leading-relaxed">
            If you get rotten items – return immediately to us.
          </p>
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
