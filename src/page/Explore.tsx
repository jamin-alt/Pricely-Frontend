import { useState, useEffect } from "react";
import Header from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";
import ExploreCategorySection from "@/components/sections/ExploreCategorySection";
import { getExploreContents } from "@/lib/api";
import { LoadingDots, SkeletonLoader, GradientSpinner, LoadingText, LoadingSpinner}  from "@/components/ui/loading";

const Explore = () => {
  const [filters, setFilters] = useState({
    search: "",
    vendors: [] as string[],
    categories: [] as string[],
    minPrice: "",
    maxPrice: "",
    sortPrice: "",
  });

  const [categories, setCategories] = useState<any[]>([]); // array of category objects
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchExplore = () => {
    setLoading(true);
    setError(null);
    getExploreContents()
      .then((data) => {
        setCategories(data.products || []);
      })
      .catch((err) => {
        console.error("Error fetching explore contents:", err);
        setError("Connection error: Unable to connect to backend server.");
        setCategories([]);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchExplore();
  }, []); // run once on mount

  if (loading) return <LoadingText />;

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <Sidebar />
        <main className="pt-16 lg:pl-56">
          <div className="p-8 max-w-xl mx-auto text-center py-24">
            <h2 className="text-2xl font-bold text-foreground mb-2">Connection Error</h2>
            <p className="text-muted-foreground mb-6">{error}</p>
            <button
              onClick={fetchExplore}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90"
            >
              Try Again
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Sidebar />

      {/* Main Content */}
      <main className="pt-16 lg:pl-56">
        <div className="p-4 lg:p-8 max-w-8xl">
          {/* Page Title */}
          <div className="mb-8">
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
              Explore
            </h1>
            <p className="text-muted-foreground">
              Browse products by category and compare prices across stores
            </p>
          </div>

          {/* Category Sections */}
          {categories.map((category) => (
            <ExploreCategorySection
              key={category.slug}
              title={category.title}
              slug={category.slug}
              products={category.products}
            />
          ))}
        </div>
      </main>
    </div>
  );
};

export default Explore;
