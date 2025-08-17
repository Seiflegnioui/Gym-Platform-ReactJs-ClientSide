import React from "react";
import cntct from '../../assets/contact.jpg'
import abt1 from '../../assets/abt1.jfif'
import abt2 from '../../assets/abt2.jpg'

export default function About() {
  return (
    <div id="about" className="max-w-5xl mx-auto py-10 px-4 font-medium">
      <h1 className="text-3xl font-bold mb-4 flex items-center">
        About PumpShot
        <hr className="flex-grow border-t-2 border-red-800 ml-4" />
      </h1>

      <div className="flex flex-col space-y-10">
        {/* General Introduction */}
        <div className="flex flex-col md:flex-row items-center md:space-x-4">
          <img
            src={cntct}
            alt="Gym Overview"
            className="w-full md:w-1/2 rounded-lg shadow-lg"
          />
          <p className="md:w-1/2 text-lg">
            Welcome to PumpShot, your ultimate destination for fitness and
            well-being! Our gym is equipped with the latest workout machines and
            a vibrant community that inspires you to push your limits. Whether
            you’re a beginner or a fitness enthusiast, PumpShot is here to
            support your fitness journey with personalized attention and a
            motivating environment.
          </p>
        </div>

        {/* Services */}
        <div className="flex flex-col md:flex-row items-center md:space-x-4 md:flex-row-reverse">
          <img
            src={abt1}
            alt="Services"
            className="w-full md:w-1/2 rounded-lg shadow-lg"
          />
          <p className="md:w-1/2 text-lg">
            At PumpShot, we offer a variety of services tailored to meet your
            fitness needs. From personal training and group classes to
            nutritional guidance and wellness programs, our experienced staff is
            dedicated to helping you achieve your fitness goals. Join our
            classes ranging from high-intensity interval training (HIIT) to
            yoga, and discover a community that shares your passion for fitness.
          </p>
        </div>

        {/* Contact */}
        <div className="flex flex-col md:flex-row items-center md:space-x-4">
          <img
            src={abt2}
            alt="Contact"
            className="w-full md:w-1/2 rounded-lg shadow-lg"
          />
          <p className="md:w-1/2 text-lg">
            We’d love to hear from you! For inquiries about memberships,
            classes, or personal training, feel free to reach out. You can
            contact us via email at contact@pumpShot.com or call us at (123)
            456-7890. Visit us at our location and discover how PumpShot can
            transform your fitness journey today!
          </p>
        </div>
      </div>
    </div>
  );
}
