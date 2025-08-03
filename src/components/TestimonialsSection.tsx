import React from "react";

const testimonials = [
  {
    quote: "HumbleWalking guided me through every step, from university selection to visa application. I'm thrilled to share that my UK student visa has been approved!",
    author: "Chirag Baid",
    rating: 5,
  },
  {
    quote: "Humble Walking is the best consultant for studying abroad. They helped me in each and every step, and I got my visa for Australia!",
    author: "Priyanshu Ranjan",
    rating: 5,
  },
  {
    quote: "I had an amazing experience with Humblewalking. The entire process was smooth and I received my Canada study visa. Highly recommended!",
    author: "Rohan Sharma",
    rating: 5,
  },
];

const StarIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    className={`w-5 h-5 ${className}`}
  >
    <path
      fillRule="evenodd"
      d="M10.868 2.884c.321-.662 1.259-.662 1.58 0l1.886 3.896a1 1 0 00.95.69h4.093c.732 0 1.041.986.505 1.488l-3.31 2.404a1 1 0 00-.364 1.118l1.267 4.105c.224.726-.584 1.34-1.22.932L10 15.347l-3.755 2.72a1 1 0 01-1.22-.932l1.267-4.105a1 1 0 00-.364-1.118L2.616 8.958c-.536-.502-.227-1.488.505-1.488h4.093a1 1 0 00.95-.69L10.868 2.884z"
      clipRule="evenodd"
    />
  </svg>
);

const TestimonialsSection: React.FC = () => (
  <section className="py-16 sm:py-20 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
    <div className="mx-auto max-w-7xl px-6 lg:px-8">
      
      {/* Section Header */}
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
          What Our Students Say
        </h2>
        <p className="mt-4 text-lg leading-8 text-gray-600 dark:text-gray-400">
          Real stories from students we've helped on their journey abroad.
        </p>
      </div>

      {/* Testimonials Grid */}
      <div className="mx-auto mt-12 grid max-w-lg grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3">
        {testimonials.map((testimonial) => (
          <div key={testimonial.author} className="flex flex-col rounded-2xl bg-white dark:bg-gray-800 shadow-lg ring-1 ring-gray-900/5">
            <div className="flex flex-1 flex-col justify-between p-6">
              
              {/* Star Rating */}
              <div className="flex items-center mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <StarIcon key={i} className="text-yellow-400" />
                ))}
              </div>

              {/* The Quote */}
              <blockquote className="text-gray-900 dark:text-white">
                <p className="text-lg font-body italic">"{testimonial.quote}"</p>
              </blockquote>

              {/* The Author */}
              <div className="mt-6">
                <p className="font-semibold font-subheading text-gray-700 dark:text-gray-300">
                  - {testimonial.author}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
    </div>
  </section>
);

export default TestimonialsSection;