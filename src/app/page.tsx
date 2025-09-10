"use client";

import Image from "next/image";
import { Globe, Briefcase, Clapperboard, Volleyball, Pill } from "lucide-react";

function Card(props: { children: React.ReactNode; className?: string }) {
  return (
    <div className={"bg-white rounded-2xl shadow-2xl " + (props.className || "")}>
      {props.children}
    </div>
  );
}

function CategoryMenu() {
  return (
    <Card className="flex flex-col gap-2 p-4 h-full">
      {[
        { icon: Globe, label: "Global" },
        { icon: Briefcase, label: "Business" },
        { icon: Clapperboard, label: "Entertainment" },
        { icon: Volleyball, label: "Sports", active: true },
        { icon: Pill, label: "Health" },
      ].map(function (item, index) {
        return (
          <button
            key={index}
            className={
              "flex items-center gap-3 px-4 py-2 rounded-xl transition " +
              (item.active
                ? "bg-blue-500 text-white shadow-md"
                : "hover:bg-gray-100 text-gray-700")
            }
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </button>
        );
      })}
    </Card>
  );
}

export default function Home() {
  return (
    <main className="bg-indigo-50 min-h-screen text-gray-800 p-8">
      <section className="max-w-6xl mx-auto flex flex-col gap-6">
        
        <div className="flex flex-col lg:flex-row gap-6">
          <Card className="flex flex-col md:flex-row p-6 flex-1">
            <div className="md:w-1/3 w-full">
              <Image
                src="/images/lamp.jpg"
                alt="Lamp"
                width={800}
                height={400}
                className="rounded-xl object-cover w-full h-52 md:h-full"
              />
            </div>
            <div className="flex-1 mt-4 md:mt-0 md:pl-6">
              <h2 className="font-semibold text-lg md:text-xl mb-2">
                Green plants are going to Extinct about 500 times faster than
                they should, Study finds
              </h2>
              <p className="text-gray-500 text-sm mb-4">
                If you are the sort of person who just can not keep a plant
                alive, you are not alone according to a new study published June
                10 in the journal Nature..
              </p>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Image
                  src="/images/alexander.jpg"
                  alt="Alexander Parkinson"
                  width={32}
                  height={32}
                  className="rounded-full"
                />
                <div className="grid not-italic">
                  <span className="font-bold">Alexander Parkinson</span>
                  <time dateTime="2019-06-20">Jun 20, 2019</time>
                </div>
              </div>
            </div>
          </Card>
          <aside className="lg:w-1/5">
            <CategoryMenu />
          </aside>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          
          <Card className="flex flex-col p-6 flex-[0.8]">
            <Image
              src="/images/coffee.jpg"
              alt="Coffee"
              width={600}
              height={400}
              className="rounded-xl mb-4 object-cover w-full h-60"
            />
            <h3 className="font-semibold mb-2">
              How to make the perfect morning coffee, according to the Science
            </h3>
            <div className="flex items-center gap-2 text-sm text-gray-600 mt-2">
              <Image
                src="/images/tara.jpg"
                alt="Tara Gibson"
                width={28}
                height={28}
                className="rounded-full"
              />
              <span>
                Tara Gibson • <time dateTime="2019-07-13">Jul 13, 2019</time>
              </span>
            </div>
          </Card>

          <div className="flex flex-col flex-[3] gap-6">
            
            <div className="flex flex-col md:flex-row gap-6">
              <Card className="p-6 flex flex-col h-40">
                <div className="flex border border-gray-200 rounded-xl overflow-hidden">
                  <input
                    placeholder="Search for articles"
                    className="flex-1 p-2 text-sm outline-none bg-transparent"
                  />
                  <button className="bg-blue-500 text-white px-4 py-0">🔍</button>
                </div>
                <ul className="flex flex-wrap gap-2 mt-4 text-gray-600">
                  {["Politics", "Science", "Movies", "Technology"].map(function (tag) {
                    return (
                      <li key={tag} className="px-2 py-1 bg-gray-100 rounded">
                        #{tag}
                      </li>
                    );
                  })}
                </ul>
              </Card>

              <Card className="p-5 flex gap-2 h-40 flex-1">
                <Image
                  src="/images/edificio.jpg"
                  alt="Short film"
                  width={200}
                  height={200}
                  className="rounded-xl object-cover w-40 h-30"
                />
                <div>
                  <h2>▶</h2>
                  <h3 className="font-semibold mb-2">An Inspiring Short Film</h3>
                  <p className="text-sm text-gray-500">👁 80,989</p>
                </div>
              </Card>
            </div>

            <div className="flex gap-5">
              <Card className="flex flex-col sm:flex-row flex-[20] p-4">
                <div className="sm:w-1/3 w-full flex justify-center">
                  <Image
                    src="/images/alex.jpg"
                    alt="Alex Morrison"
                    width={300}
                    height={300}
                    className="rounded-2xl object-cover h-36 sm:h-48 w-full sm:w-auto"
                  />
                </div>
                <div className="flex-1 sm:ml-4 mt-3 sm:mt-0 flex flex-col">
                  <h3 className="font-semibold">Alex Morrison</h3>
                  <p className="text-sm text-gray-500">Senior Journalist</p>
                  <div className="bg-gray-50 rounded-xl p-3 mt-3">
                    <ul className="flex justify-around text-sm text-gray-600">
                      <li>
                        Articles: <strong>34</strong>
                      </li>
                      <li>
                        Followers: <strong>980</strong>
                      </li>
                      <li>
                        Rating: <strong>8.9</strong>
                      </li>
                    </ul>
                  </div>
                  <div className="flex gap-5 mt-3">
                    <button className="px-4 py-2 rounded-xl border border-gray-300 bg-white text-gray-800">
                      Chat
                    </button>
                    <button className="px-4 py-2 rounded-xl bg-blue-500 text-white">
                      Follow
                    </button>
                  </div>
                </div>
              </Card>

              <div className="flex flex-col gap-6">
                <div className="flex gap-4 justify-center items-center">
                  {["⬅", "➡"].map(function (arrow, i) {
                    return (
                      <button
                        key={i}
                        className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow-2xl hover:bg-gray-100"
                      >
                        {arrow}
                      </button>
                    );
                  })}
                </div>
                <Card className="p-4 flex flex-wrap gap-2 items-center">
                  {["Donald Trump", "USA", "Politics", "2020"].map(function (tag, i) {
                    return (
                      <span
                        key={i}
                        className={
                          "px-3 py-1 text-sm rounded " +
                          (tag === "2020"
                            ? "bg-blue-100 text-blue-600 font-medium"
                            : "bg-gray-100 text-gray-700")
                        }
                      >
                        {tag}
                      </span>
                    );
                  })}
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
