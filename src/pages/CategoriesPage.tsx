import { ArrowRight, ChevronRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ToolCard } from '../components/ToolCard';
import { ToolIcon } from '../components/ToolIcon';
import { CATEGORIES, getCategoryBySlug } from '../data/categories';
import { getToolsByCategory } from '../data/tools';
import { buildBreadcrumbSchema, useSeo } from '../hooks/useSeo';

export function CategoriesIndexPage() {
  useSeo({
    title: 'Video Tool Categories – Browse 8 Collections | RajVideoBox',
    description:
      'Explore all 8 video tool categories on RajVideoBox: Compressors, Converters, Editors, Resizers, Social Media, Audio & Video, Information, and Utilities.',
    canonicalPath: '/categories',
    jsonLd: [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Categories', path: '/categories' },
      ]),
    ],
  });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <header className="space-y-3 max-w-3xl">
        <p className="text-xs font-mono font-semibold text-[#7C3AED] dark:text-[#C084FC]">
          8 Curated Collections
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#171426] dark:text-[#F4F2FA]">
          Video Tool Categories
        </h1>
        <p className="text-base text-[#77738A] dark:text-[#A7A2BD]">
          Choose a workflow category below to find the right browser-based video tool quickly.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CATEGORIES.map((category) => {
          const tools = getToolsByCategory(category.slug);
          return (
            <div
              key={category.slug}
              className="rounded-3xl border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] p-6 space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7C3AED]/15 to-[#F43F5E]/15 dark:from-[#7C3AED]/25 dark:to-[#F43F5E]/20 text-[#7C3AED] dark:text-[#C084FC] shrink-0">
                    <ToolIcon name={category.icon} className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-[#171426] dark:text-[#F4F2FA]">
                      {category.name}
                    </h2>
                    <p className="mt-1 text-sm text-[#77738A] dark:text-[#A7A2BD]">
                      {category.description}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs font-semibold text-[#77738A] dark:text-[#A7A2BD] shrink-0 tabular-nums">
                  {tools.length} tools
                </span>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {tools.map((tool) => (
                  <Link
                    key={tool.slug}
                    to={`/tools/${tool.slug}`}
                    className="rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3 py-1.5 text-xs font-semibold text-[#171426] dark:text-[#F4F2FA] hover:border-[#7C3AED] transition-colors"
                  >
                    {tool.name}
                  </Link>
                ))}
              </div>

              <div className="pt-2 border-t border-[#EAE7F2] dark:border-[#2B2542]">
                <Link
                  to={`/category/${category.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C3AED] dark:text-[#C084FC] hover:underline"
                >
                  Open {category.name} page
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function CategoryDetailPage() {
  const { slug = '' } = useParams();
  const category = getCategoryBySlug(slug);

  useSeo({
    title: category ? category.seoTitle : '404 – Category Not Found | RajVideoBox',
    description: category
      ? category.seoDescription
      : 'The requested video tool category does not exist on RajVideoBox.',
    canonicalPath: category ? `/category/${category.slug}` : '',
    robots: category ? 'index, follow' : 'noindex, nofollow',
    jsonLd: category
      ? [
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Categories', path: '/categories' },
            { name: category.name, path: `/category/${category.slug}` },
          ]),
        ]
      : [],
  });

  if (!category) {
    return (
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-20 text-center space-y-4">
        <h1 className="text-3xl font-extrabold text-[#171426] dark:text-[#F4F2FA]">
          Category not found
        </h1>
        <Link
          to="/categories"
          className="inline-flex rounded-xl bg-[#7C3AED] px-5 py-3 text-sm font-semibold text-white"
        >
          Browse All Categories
        </Link>
      </div>
    );
  }

  const tools = getToolsByCategory(category.slug);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#77738A] dark:text-[#A7A2BD]">
        <Link to="/" className="hover:text-[#7C3AED]">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link to="/categories" className="hover:text-[#7C3AED]">
          Categories
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-[#171426] dark:text-[#F4F2FA]">{category.name}</span>
      </nav>

      <header className="flex flex-col sm:flex-row sm:items-start gap-5 max-w-3xl">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7C3AED] via-[#A855F7] to-[#F43F5E] text-white shrink-0">
          <ToolIcon name={category.icon} className="h-7 w-7" />
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#171426] dark:text-[#F4F2FA]">
            {category.name}
          </h1>
          <p className="text-base text-[#77738A] dark:text-[#A7A2BD]">{category.description}</p>
          <p className="font-mono text-xs text-[#7C3AED] dark:text-[#C084FC]">
            {tools.length} browser-based {tools.length === 1 ? 'tool' : 'tools'} available
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {tools.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>

      {/* Other Categories */}
      <section className="pt-8 border-t border-[#EAE7F2] dark:border-[#2B2542] space-y-4">
        <h2 className="text-lg font-bold text-[#171426] dark:text-[#F4F2FA]">
          Explore Other Categories
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {CATEGORIES.filter((c) => c.slug !== category.slug).map((other) => (
            <Link
              key={other.slug}
              to={`/category/${other.slug}`}
              className="rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] px-4 py-2 text-sm font-medium text-[#171426] dark:text-[#F4F2FA] hover:border-[#7C3AED]"
            >
              {other.name}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
