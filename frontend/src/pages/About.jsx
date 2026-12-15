
import Navbar from "../components/Navbar";

function About() {
  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-purple-50 py-16 px-4">
        <div className="max-w-6xl mx-auto">

          <h1 className="text-4xl font-bold text-center text-purple-950">
            About ViloPixel
          </h1>

          <p className="text-center text-gray-600 mt-6 max-w-2xl mx-auto leading-7">
            ViloPixel helps you reduce image file sizes quickly and easily
            while maintaining good image quality.
          </p>

          <div className="mt-12 bg-white rounded-3xl shadow-md p-8 md:p-10 border border-purple-100">
            <h2 className="text-2xl font-semibold text-purple-700">
              Why Choose ViloPixel?
            </h2>

            <p className="text-gray-600 mt-4 leading-7">
              Upload your image, choose your desired target size,
              compress it and download your image easily.
            </p>
          </div>

        </div>
      </section>
    </>
  );
}

export default About;
