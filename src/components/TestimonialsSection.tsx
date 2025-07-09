const TestimonialsSection = () => (
  <>
  <section className="testimonials">
    <div className="mx-auto max-w-xl text-center mt-8 sm:mt-12">
      <h3 className="font-heading text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
        What our users say
      </h3>
      <blockquote className="italic font-body text-base sm:text-lg text-muted-foreground mb-2">
        "Lovable helped us communicate better and feel closer than ever."
      </blockquote>
      <div className="font-subheading text-foreground text-sm sm:text-base">- Happy Couple</div>
    </div>
  </section>
  
  <section className="testimonials py-12 sm:py-16 bg-white dark:bg-gray-900 transition-colors duration-300">
    <div className="mx-auto max-w-xl text-center mt-8 sm:mt-12">
      <h3 className="font-heading text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-gray-900 dark:text-white">
        What our users say
      </h3>
      <blockquote className="italic font-body text-base sm:text-lg text-muted-foreground dark:text-gray-400 mb-2">
        "HumbleWalking helped us navigate the complex world of international education and achieve our dreams."
      </blockquote>
      <div className="font-subheading text-foreground dark:text-gray-300 text-sm sm:text-base">- Satisfied Student</div>
    </div>
  </section>
  </>
);
export default TestimonialsSection;
