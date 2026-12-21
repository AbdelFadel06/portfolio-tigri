import type { Locale } from "next-intl";
import {
  getTestimonialsMetadata,
  TestimonialsView,
} from "@/components/sections/testimonials/testimonials-view";
import { getTestimonials, TESTIMONIALS_PER_PAGE } from "@/lib/sanity/queries";

type Props = PageProps<"/[locale]/temoignages/page/[page]">;

export async function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  const testimonials = await getTestimonials(params.locale as Locale);
  const pageCount = Math.ceil(testimonials.length / TESTIMONIALS_PER_PAGE);
  return Array.from({ length: Math.max(pageCount - 1, 0) }, (_, index) => ({
    page: String(index + 2),
  }));
}

export async function generateMetadata({ params }: Props) {
  const { page } = await params;
  return getTestimonialsMetadata({ page });
}

export default async function PaginatedTestimonialsPage({ params }: Props) {
  const { page } = await params;
  return <TestimonialsView page={page} />;
}
