import Header from "../components/Header";
import CartPage from "../components/Cart/CartPage";

export default function Cart() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <Header />
      <main>
        <CartPage />
      </main>
    </div>
  );
}
