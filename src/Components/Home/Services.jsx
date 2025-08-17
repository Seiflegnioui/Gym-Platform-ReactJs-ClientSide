import React from 'react';
import { IoMdHome } from 'react-icons/io';
import servicespic from '../../assets/srvpic.jpg'

export default function Services() {
  return (
    <div id='services' className='min-h-screen bg-gradient-to-r from-white to-red-50 '>

      <div className='text-[37px] flex justify-center font-bold '>

      <h1 className="my-4" >Our Services</h1>
      </div>
    <section className='bg-gradient-to-r from-white to-red-50 flex justify-center items-center m-8'>
    <div className='flex items-start justify-center' 
    style={{ fontFamily: 'Poppins' }}>
      <div className="flex flex-wrap space-x-8">
        <div className='flex-col h-96'>
          <div className="w-full max-w-[300px] rounded-sm p-6 shadow-gray-200 shadow-md  mt-48 bg-white">
            <IoMdHome className="text-4xl font-bold mb-4" />
            <h2 className="text-3xl font-bold mb-4">Selling</h2>
            <p className="text-gray-700 text-xs">
              Even though you are not a member, you can shop for a wide range of high-quality gym equipment and accessories. From the latest fitness gadgets to essential workout gear, our store has everything you need to boost your fitness routine. Explore our collection of treadmills, weights, yoga mats, and more, all designed to help you achieve your fitness goals efficiently and effectively.
            </p>
          </div>
        </div>

        <div className='flex-col h-96'>
          <div className="w-full max-w-[300px] shadow-gray-200 shadow-md rounded-sm p-6 mt-24 bg-white">
            <IoMdHome className="text-4xl font-bold mb-4" />
            <h2 className="font-bold mb-4 text-3xl">Coaches</h2>
            <p className="text-gray-700 text-xs">
              Access expert coaching advice, whether you're a member or not. Our team of certified fitness coaches is here to provide you with personalized workout plans and nutrition guidance. Whether you’re looking to lose weight, build muscle, or improve your overall fitness, our coaches offer tailored solutions and support to help you stay motivated and reach your goals.
            </p>
          </div>
        </div>

        <div className='flex-col h-96'>
          <div className="w-full max-w-[300px] shadow-gray-200 rounded-sm p-6 shadow-md bg-white">
            <IoMdHome className="text-4xl font-bold mb-4" />
            <h2 className="text-3xl font-bold mb-4">Support</h2>
            <p className="text-gray-700 text-xs">
              Get support and guidance on your fitness journey anytime. Our dedicated support team is available to answer your questions, provide technical assistance, and offer tips to help you get the most out of your fitness equipment and coaching services. Whether you need help with setup, troubleshooting, or just some motivational advice, we're here to assist you every step of the way.
            </p>
          </div>
        </div>
      </div>
    </div>
    </section>
    </div>

  );
}
