import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  AccountPromo,
  CategorySection,
  Hero,
  OfferSection,
  ProductSection,
  PromoSection,
  TestimonialSection
} from "../components/storefront/StorefrontSections";
import { featuredProducts } from "../data";
import { useStorefrontAuth } from "../hooks/useStorefrontAuth";
import { catalogService } from "../services/catalogService";

export function StorefrontPage() {
  const { currentUser } = useStorefrontAuth();
  const [products, setProducts] = useState([]);
  const [apiReady, setApiReady] = useState(false);
  const [searchParams] = useSearchParams();
  const searchQuery = (searchParams.get("q") || "").trim().toLowerCase();

  useEffect(() => {
    let active = true;
    let intervalId;

    async function loadProducts() {
      try {
        const productData = await catalogService.getProducts();
        if (active) {
          setProducts(productData);
          setApiReady(true);
        }
      } catch {
        if (active) {
          setApiReady(false);
        }
      }
    }

    loadProducts();
    // Poll for new products every 5 seconds
    intervalId = setInterval(loadProducts, 5000);

    return () => {
      active = false;
      if (intervalId) clearInterval(intervalId);
    };
  }, []);

  const productSource = products.length ? products : featuredProducts;
  const filteredProducts = useMemo(() => {
    if (!searchQuery) {
      return productSource;
    }

    return productSource.filter((product) => {
      const searchableText = [
        product.name,
        product.category,
        product.unit,
        product.badge
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableText.includes(searchQuery);
    });
  }, [productSource, searchQuery]);

  return (
    <main>
      {searchQuery ? (
        <ProductSection
          products={filteredProducts}
          apiReady={apiReady}
          searchQuery={searchQuery}
        />
      ) : (
        <>
          <Hero />
          <ProductSection
            products={filteredProducts}
            apiReady={apiReady}
            searchQuery={searchQuery}
          />
        </>
      )}
      <PromoSection />
      <OfferSection />
      <TestimonialSection />
    </main>
  );
}
