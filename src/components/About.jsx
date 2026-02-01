import React from 'react'
import HeroBanner from './innerHeader/Herobanner';

const About = () => {
    const bannerContent = {
    subtitle: "",
    title: "ABOUT US",
    backgroundImage: "../../public/images/heading-bg.jpg"
  };
  return (
    <div>
        <HeroBanner
            subtitle={bannerContent.subtitle}
            title={bannerContent.title}
            backgroundImage={bannerContent.backgroundImage}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-black/80 my-16 py-16 px-6 text-white rounded-lg">
            <h2 className="text-3xl font-bold mb-4">Welcome to Our Training Institute</h2>
            <p className="mb-4"></p>
            <p className="mb-4">At Our Training Institute, we are dedicated to providing top-notch education and training programs to help individuals enhance their skills and achieve their career goals. Our experienced instructors and comprehensive curriculum ensure that our students receive the best learning experience possible.</p>
            <p className="mb-4">We offer a wide range of courses in various fields, including technology, business, healthcare, and more. Our state-of-the-art facilities and hands-on training approach enable students to gain practical knowledge and real-world experience.</p>
            <p className="mb-4">Join us today and take the first step towards a brighter future!</p>
        </div>
    </div>
  )
}

export default About