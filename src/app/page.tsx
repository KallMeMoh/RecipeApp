import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import hero from '../../public/hero.png';
import sectionImg from '../../public/section1.png';

export default function Home() {
  return (
    <div className="pt-16 bg-secondary w-full min-h-screen">
      <div className="w-full lg:w-[80%] mx-auto p-2 md:p-4">
        <div className="flex flex-col gap-20">
          <main className="flex flex-col items-center justify-center h-[30vh] md:h-[50vh]">
            <h1 className="text-4xl md:text-8xl text-primary text-center font-bold mb-4 p-4">
              <span>Healthy</span> meals, zero fuss
            </h1>
            <div className="mb-14 text-center">
              <p className="text-lg text-gray-800">
                Discover eight quick, whole-food recipes that you can cook
                tonight
              </p>
              <p className="text-lg text-gray-800">
                --no proceed junk, no guesswork.
              </p>
            </div>
            <Link href="/recipes">
              <Button className="p-6 md:p-8 text-md md:text-xl cursor-pointer">
                Start Exploring
              </Button>
            </Link>
          </main>
          <section>
            <div className="p-6">
              <div className="w-full bg-white p-2 rounded-xl">
                <Image src={hero} alt="Hero Image" className="w-full" />
              </div>
            </div>
          </section>
          <section>
            <h2 className="text-primary text-5xl font-semibold text-center mb-8">
              What you'll get
            </h2>
            <div className="flex justify-between gap-4 p-8 flex-col md:flex-row">
              <div className="w-full lg:w-1/3 flex flex-col gap-6">
                <div className="bg-white rounded-md size-16 flex justify-center items-center">
                  <i className="fas fa-carrot text-2xl text-orange-300"></i>
                </div>
                <h3 className="text-primary text-2xl font-semibold">
                  Whole-food recipes
                </h3>
                <p className="text-gray-500 text-lg max-w-80">
                  Each dish uses everyday, unprocessed ingredients.
                </p>
              </div>
              <div className="w-full lg:w-1/3 flex flex-col gap-6">
                <div className="bg-white rounded-md size-16 flex justify-center items-center">
                  <i className="fas fa-octagon text-2xl text-teal-400"></i>
                </div>
                <h3 className="text-primary text-2xl font-semibold">
                  Minimum fuss
                </h3>
                <p className="text-gray-500 text-lg max-w-80">
                  All recipes are designed to make eating healthy quick and easy
                </p>
              </div>
              <div className="w-full lg:w-1/3 flex flex-col gap-6">
                <div className="bg-white rounded-md size-16 flex justify-center items-center">
                  <i className="fas fa-search text-2xl text-gray-500"></i>
                </div>
                <h3 className="text-primary text-2xl font-semibold">
                  Search in seconds
                </h3>
                <p className="text-gray-500 text-lg max-w-80">
                  Filter by name or ingredients and jump straight to the recipe
                  you need.
                </p>
              </div>
            </div>
            <hr />
          </section>
          <section>
            <div className="flex items-center justify-between px-6 flex-col md:flex-row">
              <div className="w-full md:w-2/5 mb-4">
                <h2 className="text-4xl text-primary font-bold mb-6">
                  Built for real life
                </h2>
                <p className="text-lg text-gray-500">
                  Cooking shouldn't br complicated. These recipes come in under{' '}
                  <span>30 minutes</span> of active time, fit busy schedules,
                  and taste good enough to repeat.
                </p>
                <br />
                <p className="text-lg text-gray-500">
                  Whether you're new to the kitchen or just need fresh ideas,
                  we've got you covered
                </p>
              </div>
              <div className="w-full md:w-2/5 mb-4">
                <div className="bg-white p-2 rounded-lg">
                  <Image
                    src={sectionImg}
                    alt="Chef cooking healthy meal"
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          </section>
          <section>
            <div className="p-6">
              <div className="bg-[#e8ede7] rounded-lg w-full flex items-center justify-around h-[25vh]">
                <div className="w-1/5 flex justify-center">
                  <i className="fas fa-spoon text-gray-300 text-6xl lg:text-9xl"></i>
                </div>
                <div className="w-3/5 p-6 md:p-10 text-center">
                  <h4 className="mb-4 text-2xl md:text-4xl text-primary font-bold">
                    Ready to cook smarter?
                  </h4>
                  <p className="mb-4">
                    Hit the button, pick a recipes, and get dinner on the
                    table--fasts.
                  </p>
                  <Link href="/recipes">
                    <Button className="cursor-pointer">Browse Recipes</Button>
                  </Link>
                </div>
                <div className="w-1/5 flex justify-center">
                  <i className="fas fa-utensils text-gray-300 text-6xl lg:text-9xl"></i>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
