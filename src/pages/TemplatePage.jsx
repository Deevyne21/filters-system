import { useParams, useNavigate } from "react-router-dom";
import { templates } from "../data/mockData";

export default function TemplatePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const tpl = templates.find((t) => t.id === id);

  if (!tpl) return <div className="p-8">Template not found</div>;

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 text-sm text-primary"
      >
        ← Back
      </button>
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <div className="aspect-video">
          <img
            src={tpl.preview}
            alt={tpl.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-6">
          <h1 className="text-2xl font-heading">{tpl.title}</h1>
          <div className="text-sm text-slate-500 mb-3">
            By {tpl.author} • {tpl.tags.join(", ")}
          </div>
          <p className="text-slate-700">
            Detailed information about the template goes here. Price:{" "}
            {tpl.price ? `$${tpl.price}` : "Free"}
          </p>
          <div className="mt-6">
            <button className="bg-primary text-white px-4 py-2 rounded-lg">
              Use Template
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
