import {
  getTestimonialsMetadata,
  TestimonialsView,
} from "@/components/sections/testimonials/testimonials-view";

export const generateMetadata = () => getTestimonialsMetadata({});

export default function TestimonialsPage() {
  return <TestimonialsView />;
}
