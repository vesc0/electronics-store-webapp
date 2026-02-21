import axios from "axios";
import ProductCard from "./components/ProductCard";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Newsletter from "./components/Newsletter";
import Banner from "./components/Banner";
import ScrollButtons from "./components/ScrollButtons";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

interface Product {
  _id: string;
  name: string;
  category: string;
  price: number;
  imageUrl: string;
}

const Home = async () => {
  let accessories: Product[] = [];
  let sensors: Product[] = [];

  try {
    const [accessoriesRes, sensorsRes] = await Promise.all([
      axios.get<Product[]>(`${API_URL}/api/products/category/Accessories`),
      axios.get<Product[]>(`${API_URL}/api/products/category/Sensors`),
    ]);

    accessories = accessoriesRes.data;
    sensors = sensorsRes.data;
  } catch (error) {
    console.error("Error fetching data:", error);
  }

  const renderCategory = (categoryProducts: Product[], categoryLabel: string) => (
    <div className="mb-8">
      <h3 className="text-lg sm:text-xl font-semibold ml-4 sm:ml-8 mb-4">{categoryLabel}</h3>
      <div className="relative">
        <div id={`${categoryLabel}-scroll`} className="flex overflow-x-auto space-x-3 sm:space-x-4 scrollbar-hide px-4 sm:px-8">
          {categoryProducts.map((product) => (
            <div
              key={product._id}
              className="min-w-[180px] sm:min-w-[220px] md:min-w-[250px] max-w-[180px] sm:max-w-[220px] md:max-w-[250px] flex-shrink-0"
            >
              <ProductCard
                _id={product._id}
                name={product.name}
                category={product.category}
                price={product.price}
                imageUrl={product.imageUrl}
              />
            </div>
          ))}
        </div>
        <ScrollButtons scrollContainerId={`${categoryLabel}-scroll`} />
      </div>
    </div>
  );

  return (
    <div>
      <Navbar />
      <Banner />
      <div className="px-4 sm:px-6 lg:px-8 mt-4">
        <h1 className="text-xl sm:text-2xl font-semibold mb-4 ml-0 sm:ml-4">Popular categories</h1>
        {renderCategory(accessories, "Accessories")}
        {renderCategory(sensors, "Sensors")}
      </div>
      <Newsletter />
      <Footer />
    </div>
  );
};

export default Home;