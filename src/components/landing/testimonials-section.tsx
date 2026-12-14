import { createClient } from "@/lib/supabase/server";
import { TestimonialCarousel } from "./testimonial-carousel";

export async function TestimonialsSection() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("testimonials")
    .select("id, name, quote, tag, location")
    .eq("published", true)
    .eq("consent_granted", true)
    .order("sort_order")
    .order("created_at", { ascending: false })
    .order("id")
    .limit(6);

  // shortcut: No admin editor yet; manage approved quotes through the SQL editor.
  if (error) {
    console.warn("Unable to load published testimonials", error.code);
    return null;
  }
  if (!data?.length) return null;

  return (
    <section className="landing-band" id="testimonials">
      <div className="landing-inner">
        <TestimonialCarousel items={data} />
      </div>
    </section>
  );
}
