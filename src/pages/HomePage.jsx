import FiltersPanel from "../components/FiltersPanel/FiltersPanel";
import FeatureCards from "../components/FeaturesGridCards/FeatureCard";
import TemplatesGrid from "../components/TemplatesGrid/TemplateGrid";
import TestimonialsCarousel from "../components/TestimonialCards/TestimonialCarousel";
import useQueryParams from "../hooks/useQueryParams";
import { templates, features, testimonials } from "../data/mockData";

export default function HomePage() {
  const [filters, setFilters] = useQueryParams({ tags: [], author: "" });

  const filterOptions = [
    {
      id: "tags",
      label: "Tags",
      type: "checkbox",
      choices: [
        { value: "marketing", label: "Marketing" },
        { value: "product", label: "Product" },
        { value: "ui", label: "UI" },
        { value: "ecommerce", label: "E-commerce" },
        { value: "portfolio", label: "Portfolio" },
      ],
    },
    {
      id: "author",
      label: "Author",
      type: "select",
      choices: [
        { value: "Alice", label: "Alice" },
        { value: "Bob", label: "Bob" },
        { value: "Cleo", label: "Cleo" },
        { value: "Dev", label: "Dev" },
      ],
    },
    {
      id: "timeline",
      label: "Timeline",
      type: "timeline",
      choices: [
        { value: "7", label: "7d" },
        { value: "30", label: "30d" },
        { value: "all", label: "All" },
      ],
    },
    {
      id: "price",
      label: "Price",
      type: "select",
      choices: [
        { value: "", label: "All" },
        { value: "free", label: "Free" },
      ],
    },
  ];

  const handleSelectTemplate = (tpl) => {
    alert(`Use template: ${tpl.title}`);
  };

  return (
    <div className="p-8 grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
      <FiltersPanel
        options={filterOptions}
        filters={filters}
        onChange={setFilters}
      />

      <main>
        <section className="mb-8">
          <h1 className="text-3xl font-heading mb-3">Templates Marketplace</h1>
          <p className="text-slate-600 mb-6">
            Browse templates, filter by tags and try them out.
          </p>
          <TemplatesGrid
            templates={templates}
            filters={filters}
            pageSize={6}
            onSelect={handleSelectTemplate}
          />
        </section>

        <section className="my-14">
          <h2 className="text-2xl font-heading mb-4">Features</h2>
          <FeatureCards features={features} cols={4} />
        </section>

        <section className="my-14">
          <h2 className="text-2xl font-heading mb-4">What people say</h2>
          <TestimonialsCarousel items={testimonials} interval={4500} />
        </section>
      </main>
    </div>
  );
}
