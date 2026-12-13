import { Star } from 'lucide-react';
import { useHomeContent, useTestimonials } from '@/hooks/use-content';

const TestimonialsSection = () => {
  const { data: home } = useHomeContent();
  const { data } = useTestimonials();
  const testimonials = data?.testimonials ?? [];

  if (testimonials.length === 0) return null;

  return (
    <section className="section-rule py-24 md:py-32">
      <div className="site-container">
        <div className="mb-12 max-w-3xl">
          <p className="eyebrow mb-5">Client perspective</p>
          <h2 className="section-title">{String((home as Record<string, unknown>)?.testimonialsTitle ?? 'What it is like to work together.')}</h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {testimonials.slice(0, 2).map((testimonial, index) => (
            <figure key={testimonial.id ?? index} className="rounded-[1.5rem] border border-white/10 bg-card/70 p-7 md:p-10">
              <div className="flex gap-1 text-secondary" aria-label={`${testimonial.rating} out of 5 stars`}>
                {Array.from({ length: testimonial.rating }).map((_, star) => <Star key={star} className="h-4 w-4 fill-current" />)}
              </div>
              <blockquote className="mt-7 text-xl leading-9 text-foreground md:text-2xl">“{testimonial.content}”</blockquote>
              <figcaption className="mt-8 border-t border-white/10 pt-5">
                <p className="font-semibold">{testimonial.name}</p>
                {testimonial.role && <p className="mt-1 text-sm text-muted-foreground">{testimonial.role}</p>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
