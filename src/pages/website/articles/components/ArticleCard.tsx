import { Link } from "react-router-dom";
import { CalendarDays, Eye } from "lucide-react";
import { IMG_BASE } from "@/config";

interface Article {
  id: number | string;
  title: string;
  description?: string | null;
  category?: string | { name: string } | null;
  featured_image?: string | null;
  created_at?: string;
  slug?: string;
  views?: number | string;
}

interface ArticleCardProps {
  article: Article;
}

const formatDate = (date?: string) => {
  if (!date) return "";

  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return "";

  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const ArticleCard = ({ article }: ArticleCardProps) => {
  const articleUrl = `/articles/${article.id}`;

  const imageUrl = article.featured_image
    ? `${IMG_BASE.replace(/\/$/, "")}/${article.featured_image.replace(/^\//, "")}`
    : null;

  const date = formatDate(article.created_at);

  return (
    <article className="group h-full">
      <Link
        to={articleUrl}
        className="flex h-full flex-col rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-Orange focus-visible:ring-offset-4"
      >
        <div className="aspect-video overflow-hidden rounded-2xl bg-muted">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={article.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-Orange">
              <span className="text-sm font-semibold">Ekazi Articles</span>
            </div>
          )}
        </div>

        <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
          {date && (
            <span className="flex items-center gap-1.5">
              <CalendarDays className="size-3.5" />
              {date}
            </span>
          )}

          <span className="flex items-center gap-1.5">
            <Eye className="size-3.5" />
            {Number(article.views || 0).toLocaleString()} views
          </span>
        </div>

        <h3 className="mt-2 line-clamp-2 text-lg font-bold leading-snug tracking-tight text-foreground transition-colors group-hover:text-Orange">
          {article.title}
        </h3>
      </Link>
    </article>
  );
};

export default ArticleCard;
