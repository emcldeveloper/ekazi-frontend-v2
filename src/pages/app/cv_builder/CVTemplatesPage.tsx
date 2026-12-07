import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import { useCVData } from "@/context/TemplatesContext";

import { TEMPLATES } from "./data/constants";
import {
  useTemplatesMeta,
  useCVNormalized,
  useIncrementCvView,
} from "@/hooks/cv";
import TemplateThumbnail from "./components/TemplateThumbnail";

// Kept outside the component so the order is drawn once per app load and
// survives tab switches, refetches and returning from a preview.
let shuffledTemplates: typeof TEMPLATES | null = null;

const getShuffledTemplates = (getViews: (templateId: number) => number) => {
  shuffledTemplates ??= TEMPLATES.map((template) => ({
    template,
    // Lower viewed templates get higher chance
    score: getViews(template.id) + Math.random() * 50,
  }))
    .sort((a, b) => a.score - b.score)
    .map(({ template }) => template);

  return shuffledTemplates;
};

export default function CVTemplatesPage() {
  const navigate = useNavigate();

  // CV counts
  const {
    data: templatesMetaData,
    isPending,
    failureCount,
  } = useTemplatesMeta();
  const viewCounts = templatesMetaData?.data ?? [];

  const getTemplateViewCount = (templateId: number) => {
    const found = viewCounts.find((item) => item.template_id === templateId);

    return found?.views ?? 0;
  };

  // The order depends on view counts, so wait for them (or a failed attempt)
  const isOrderReady =
    shuffledTemplates !== null || !isPending || failureCount > 0;
  const templates = isOrderReady
    ? getShuffledTemplates(getTemplateViewCount)
    : [];

  // Increment/Add cv counts
  const { mutate: incrementView } = useIncrementCvView();

  const [activeTab, setActiveTab] = useState("all");

  const { data: templateData } = useCVData() as { data?: { data?: any } };
  const payload = templateData;
  const profile = useCVNormalized(payload);

  const handlePreview = (templateId: number, templateName: string) => {
    // Fire-and-forget: navigation shouldn't wait on the view count
    incrementView({ template_id: templateId, template_name: templateName });
    navigate(`/app/templates/${templateId}`);
  };

  return (
    <div className="space-y-4">
      <header className="max-w-2xl">
        <h1 className="text-2xl font-bold tracking-tight text-Blue">
          CV Builder
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Turn your completed profile into a professional CV by choosing a
          template that best showcases your skills and experience.
        </p>
      </header>

      <div className="mt-6">
        {/* ── Template Selection Grid ── */}
        <div className="flex items-center gap-2 mb-6 overflow-y-scroll">
          {[
            "all",
            "classic",
            "sidebar-left",
            "sidebar-right",
            "header",
            "header-sidebar",
            "modern-sidebar",
          ].map((tab) => (
            <Button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-full capitalize transition ${
                activeTab === tab
                  ? "bg-Orange text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-Orange hover:text-white"
              }`}
            >
              {tab}
            </Button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-5">
          {!isOrderReady &&
            Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                aria-hidden="true"
                className="h-72 animate-pulse rounded-xl bg-muted"
              />
            ))}

          {templates
            .filter((t) => activeTab === "all" || t.category === activeTab)
            .map((t) => {
              const TComp = t.Component;
              const viewCount = getTemplateViewCount(t.id);
              return (
                <Card
                  key={t.id}
                  onClick={() => {
                    handlePreview(t.id, t.name);
                  }}
                  className="p-0  hover:border-gray-300 hover:shadow-lg transition-all overflow-hidden group cursor-pointer"
                >
                  <CardContent className="p-0">
                    {/* Thumbnail — scaled down live render */}
                    <TemplateThumbnail>
                      <TComp profile={profile} />
                    </TemplateThumbnail>

                    <div className="p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-Orange flex items-center gap-1">
                          <Eye size={14} /> {viewCount}
                        </span>
                        {t.tier === "premium" ? (
                          <Badge className="bg-orange-50 text-orange-700">
                            {t.tier}
                          </Badge>
                        ) : (
                          <Badge className="bg-gray-100 text-gray-700">
                            {t.tier}
                          </Badge>
                        )}
                      </div>
                      <span className="font-semibold text-gray-900 text-sm">
                        {t.name}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
        </div>
      </div>
    </div>
  );
}
