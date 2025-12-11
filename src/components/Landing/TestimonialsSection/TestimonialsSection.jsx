import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";

const testimonials = [
  {
    name: "Jenna Kutcher",
    followers: "1M",
    quote:
      "This is a must-have for creators and entrepreneurs. Seriously a game-changer!",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop",
  },
  {
    name: "Marketing Harry",
    followers: "540K",
    quote: "Using Manychat, I generated $135,000 from 2 posts.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop",
  },
  {
    name: "Theresa Dinh",
    followers: "89K",
    quote: "Manychat is the best thing that ever happened to me for Instagram.",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop",
  },
  {
    name: "Konstantinos Synodinos",
    followers: "950K",
    quote: "For creators above 10k followers, Manychat is a MUST.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop",
  },
  {
    name: "Hannah Stewart",
    followers: "792K",
    quote: "I reached over 1.6M accounts (a 172% increase)...",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop",
  },
];

export default function TestimonialsSection() {
  const [isHovered, setIsHovered] = useState(false);
  const trackRef = useRef(null);
  const [itemWidth, setItemWidth] = useState(0);

  useEffect(() => {
    if (trackRef.current) {
      const firstChild = trackRef.current.querySelector(".testimonial-item");
      if (firstChild) {
        const width = firstChild.offsetWidth + 32;
        setItemWidth(width);
      }
    }
  }, []);

  const scrollDistance = itemWidth * testimonials.length;
  const duration = Math.max(20, (scrollDistance / 100) * 2);

  return (
    <section className="w-full bg-white">
      <div className="flex w-full items-center border-b border-gray-200">
        <div className="shrink-0 px-8 py-8 border-r border-gray-200">
          <div className="text-xl font-bold">
            <span className="text-purple-600 text-2xl mr-2">💜</span>
            <span className="text-lg">&apos;d by</span>
          </div>
          <div className="text-xl font-bold mt-1">Instagrammers like</div>
        </div>

        <div
          className="flex-1 overflow-hidden "
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={{
            "--scroll-distance": `${scrollDistance}px`,
            "--duration": `${duration}s`,
          }}
        >
          <div
            ref={trackRef}
            className={`testimonial-track ${isHovered ? "paused" : ""}`}
          >
            {[...testimonials, ...testimonials].map((testimonial, idx) => (
              <div key={idx} className="testimonial-item">
                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  width={68}
                  height={52}
                  className="rounded-xl w-17 h-13 object-cover object-top"
                />

                <div className="testimonial-content">
                  <div className="flex items-center gap-2">
                    <div className="bg-gray-100 px-1 py-1 text-sm">
                      {testimonial.name}
                    </div>
                    {testimonial.followers && (
                      <div className="testimonial-followers">
                        {testimonial.followers} followers
                      </div>
                    )}
                  </div>
                  <p className="testimonial-quote font-cofo-sans-mono uppercase ">
                    &quot;{testimonial.quote}&quot;
                  </p>
                  <a
                    href="#"
                    className="testimonial-link font-cofo-sans-mono text-sm "
                  >
                    LEARN MORE
                    <div className="arrow"></div>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
