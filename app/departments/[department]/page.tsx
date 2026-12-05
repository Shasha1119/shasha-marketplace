import { Suspense } from "react";
import { products } from "../../data/products";

type DepartmentPageProps = {
  params: Promise<{ department: string }>;
};

async function DepartmentContent({
  params,
}:DepartmentPageProps) {
 
  const { department } = await params;

  const departmentName = department
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const departmentProducts = products.filter(
    (product) => product.department === department
  );

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-blue-700 p-6 text-white">
        <h1 className="text-3xl font-bold">
          Shasha Marketplace
        </h1>
        <p>Everything you love, all in one place!</p>
      </header>

      <section className="p-8 text-center">
        <h2 className="text-3xl font-bold">
          {departmentName}
        </h2>
        <p className="mt-4 text-gray-600">
          Explore our {departmentName} department!
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {departmentProducts.map((product) => (
            <div 
              key={product.id}
              className="rounded-xl bg-white p-6 text-left shadow-md"
            >

            <img
              src={product.image}
              alt={product.name}
              className="mb-4 h-48 w-full rounded-lg object-cover"
            /> 
               
            <h3 className="text-xl font-bold">
              {product.name}
            </h3>

            <p className="mt-2 text-lg font-semibold text-blue-700">
              ${product.price.toFixed(2)}
            </p>

            <p className="mt-2 text-gray-600">
              Sold by: {product.seller}
            </p>

            <p className="mt-2 text-sm text-gray-500">
              {product.stock} available
            </p>

            <button
              type="button"
              className="mt-4 rounded-lg bg-blue-700 px-4 py-2 text-white"
            >
              Add to Cart
            </button>
          </div>))}
        </div>

        <a
          href="/"
          className="mt-8 inline-block rounded-lg bg-blue-700 px-6 py-3 text-white"
        >
          Back to Home
        </a>
      </section>
    </main>
  );
}

export default function DepartmentPage(props: DepartmentPageProps) {
  return (
    <Suspense fallback={<p className="p-8 text-center">Loading department...</p>}>
      <DepartmentContent {...props} />
    </Suspense>
  );
}