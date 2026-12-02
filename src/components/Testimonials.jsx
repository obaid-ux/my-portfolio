import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { FaQuoteRight, FaStar } from "react-icons/fa";
import testimonials from "./data/testimonials";
import "swiper/css";
import "swiper/css/pagination";
import "./styles/testimonials.css";

function Testimonials() {
  return (
    <section className="section-container testimonials">
      <div className="section-heading">
        <h2>Testimonials</h2>
        <p>What people say about working with me.</p>
      </div>

      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{
          700: { slidesPerView: 2 },
          1000: { slidesPerView: 3 },
        }}
        loop
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
      >
        {testimonials.map((item) => (
          <SwiperSlide key={item.id}>
            <article className="testimonial-card">
              <div className="testimonial-top">
                <FaQuoteRight aria-hidden="true" />
                <span aria-label="5 star rating">
                  {[...Array(5)].map((_, index) => (
                    <FaStar key={index} />
                  ))}
                </span>
              </div>
              <p>“{item.text}”</p>
              <h3>{item.name}</h3>
              <span>{item.role}</span>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default Testimonials;
