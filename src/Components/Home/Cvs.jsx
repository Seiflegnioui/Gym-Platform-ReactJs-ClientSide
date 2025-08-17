import React from 'react';
import { useInView } from 'react-intersection-observer';
import delivery from "../../assets/delevry.jpg";
import coach from "../../assets/coach.jpg";
import trainer from "../../assets/trainer.jpg";
import { Link } from 'react-router-dom';

export default function Cvs() {
  const { ref: memberRef, inView: memberInView } = useInView({ triggerOnce: true, threshold: 0.4 });
  const { ref: coachRef, inView: coachInView } = useInView({ triggerOnce: true, threshold: 0.4 });
  const { ref: deliveryRef, inView: deliveryInView } = useInView({ triggerOnce: true, threshold: 0.4 });

  return (
    <div className="p-8 max-w-[1200px] mx-auto">
<h1 className="text-3xl font-bold mb-4 flex items-center">
  Join Us
  <hr className="flex-grow border-t-2 border-red-800 ml-4" />
</h1>

      {/* Gym Member Section */}
      <section
        ref={memberRef}
        className={`transition-transform duration-500 ${memberInView ? 'translate-x-0 opacity-100' : 'translate-x-[-50px] opacity-0'} flex flex-col md:flex-row items-center justify-between mb-12 p-6 rounded-lg shadow-md bg-white`}
      >
        <article className="flex-1 flex justify-center md:justify-start mb-6 md:mb-0">
          <img className="w-56 h-56 object-cover rounded-full" src={trainer} alt="Trainer" />
        </article>
        <article className="flex-1 text-center md:text-left">
          <h2 className="text-2xl font-semibold mb-4">Gym Member</h2>
          <p className="mb-4 text-[15px]">
            As a Gym Member, you will have access to our state-of-the-art fitness facilities and a wide range of group classes tailored to your fitness goals. Whether you are looking to lose weight, build muscle, or simply stay active, our gym provides the perfect environment for you to achieve your objectives.
          </p>
          <p className="mb-6 text-[15px]">
            Members can also enjoy special discounts on personal training sessions, workshops, and fitness merchandise. We offer a supportive community and resources to help you stay motivated and on track with your fitness journey.
          </p>
          <Link to="/apply" className="text-red-600 hover:text-red-800 font-semibold text-lg">Send Your CV</Link>
        </article>
      </section>

      {/* Gym Coach Section */}
      <section
        ref={coachRef}
        className={`transition-transform duration-500 ${coachInView ? 'translate-x-0 opacity-100' : 'translate-x-[50px] opacity-0'} flex flex-col md:flex-row items-center justify-between mb-12 p-6  rounded-lg shadow-md bg-red-600 text-white`}
      >
        <article className="flex-1 text-center md:text-left mb-6 md:mb-0">
          <h2 className="text-2xl font-semibold mb-4">Gym Coach</h2>
          <p className="mb-4 text-[15px]">
            As a Gym Coach, you will play a crucial role in guiding our members through their fitness journeys. You will provide personalized training programs, nutritional advice, and motivational support to help clients achieve their goals.
          </p>
          <p className="mb-6 text-[15px]">
            We are looking for certified professionals with experience in various fitness disciplines, including strength training, cardio, and flexibility. Your expertise and passion will inspire others and contribute to a positive gym environment.
          </p>
          <Link to="/coach/cv" className=" hover:text-gray-200 font-semibold text-lg">Send Your CV</Link>
        </article>
        <article className="flex-1 flex justify-center md:justify-end">
          <img className="w-56 h-56 object-cover rounded-full" src={coach} alt="Coach" />
        </article>
      </section>

      {/* Delivery Boy Section */}
      <section
        ref={deliveryRef}
        className={`transition-transform duration-500 ${deliveryInView ? 'translate-x-0 opacity-100' : 'translate-x-[-50px] opacity-0'} flex flex-col md:flex-row items-center justify-between mb-12 p-6  rounded-lg shadow-md bg-white`}
      >
        <article className="flex-1 flex justify-center md:justify-start mb-6 md:mb-0">
          <img className="w-56 h-56 object-cover rounded-full" src={delivery} alt="Delivery" />
        </article>
        <article className="flex-1 text-center md:text-left">
          <h2 className="text-2xl font-semibold mb-4">Delivery Boy</h2>
          <p className="mb-4 text-[15px]">
            As a Delivery Boy, you will be responsible for ensuring timely and accurate delivery of gym equipment and supplies to our clients. You will play a key role in maintaining customer satisfaction by delivering products in excellent condition and providing exceptional service.
          </p>
          <p className="mb-6 text-[15px]">
            The ideal candidate will have strong organizational skills, a reliable vehicle, and a commitment to punctuality. If you are enthusiastic about contributing to our team's success and enjoy interacting with clients, we would love to hear from you.
          </p>
          <Link to="/apply" className="text-red-600 hover:text-red-800 font-semibold text-lg">Send Your CV</Link>
        </article>
      </section>
    </div>
  );
}
