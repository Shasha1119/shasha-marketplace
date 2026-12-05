export default function Home() {
  const departments = [
    "Groceries",
    "Fashion",
    "Electronics",
    "Beauty",
    "Home & Living",
    "Food and drinks",
  ];

  
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-blue-700 p-6 text-white">
        <h1 className="text-3xl font-bold">
          Shasha Marketplace
        </h1>
        <p>Everything you love, all in one place!</p>
      </header>
      
      <nav className="bg-blue-700 p-4 flex flex-wrap items-center justify-between gap-4 text-white">
        <input
          type="search"
          placeholder="Search Shasha Marketplace..."
          aria-label="Search products"
          className="rounded-lg p-3 text-black bg-white flex-1 min-w-40"
        />

        <div className="flex gap-4">
         <button className="rounded-lg bg-white px-4 py-2 text-blue-700">
          Account
         </button>

         <button className="rounded-lg bg-yellow-400 px-4 py-2 text-black">
          🛒 Cart (0)
         </button>
       </div>

      </nav> 

      <section className="bg-blue-50 p-10 text-center">
        <h2 className="text-4xl font-bold">
          Welcome to Shasha Marketplace!
        </h2>
        <p className="mt-4 text-lg">
          Shop your favorites at amazing prices.
        </p>
      </section>

      <section className="p-8">
        <h2 className="mb-6 text-2xl font-bold">
          Shop by Department
        </h2>

        <div className="grid gap-4 md:grid-cols-3">
          {departments.map((department) => (
            
          
          
            <a
              key={department}
              href={`/departments/${department.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-")}`}
              className="block rounded-xl bg-white p-8 text-center shadow hover:shadow-lg transition">

              <img
              src={`/departments/${department
               .toLowerCase()
               .replace(" & ", "-")
               .replace(" and ", "-")
               .replace(/ /g, "-")}.png`}
                alt={department}
                className="w-full h-40 object-cover rounded-lg mb-4"
              />
              <h3 className="text-xl font-semibold">
                {department}
              </h3>
              
            
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}

 