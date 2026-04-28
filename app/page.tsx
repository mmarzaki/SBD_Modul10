"use client";

import React, { useState, useEffect } from 'react';

const response = {
  page: 1,
  results: [
    {
      userId: 1, id: 1,
      title: "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
      body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto",
      image: "https://picsum.photos/500",
    },
    {
      userId: 1, id: 2,
      title: "qui est esse",
      body: "est rerum tempore vitae\nsequi sint nihil reprehenderit dolor beatae ea dolores neque\nfugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis\nqui aperiam non debitis possimus qui neque nisi nulla",
      image: "https://picsum.photos/500",
    },
    {
      userId: 1, id: 3,
      title: "ea molestias quasi exercitationem repellat qui ipsa sit aut",
      body: "et iusto sed quo iure\nvoluptatem occaecati omnis eligendi aut ad\nvoluptatem doloribus vel accusantium quis pariatur\nmolestiae porro eius odio et labore et velit aut",
      image: "https://picsum.photos/500",
    },
    {
      userId: 1, id: 4,
      title: "eum et est occaecati",
      body: "ullam et saepe reiciendis voluptatem adipisci\nsit amet autem assumenda provident rerum culpa\nquis hic commodi nesciunt rem tenetur doloremque ipsam iure\nquis sunt voluptatem rerum illo velit",
      image: "https://picsum.photos/500",
    },
    {
      userId: 1, id: 5,
      title: "nesciunt quas odio",
      body: "repudiandae veniam quaerat sunt sed\nalias aut fugiat sit autem sed est\nvoluptatem omnis possimus esse voluptatibus quis\nest aut tenetur dolor neque",
      image: "https://picsum.photos/500",
    }
  ]
};

export default function Home() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count > 0 && count % 10 === 0) {
      alert(`localhost:3000 says\n\n${count} is divisible by 10`);
    }
  }, [count]);

  return (
    <div className="min-h-screen bg-[#313638] font-sans pb-10">
      <nav className="bg-slate-900 text-white p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold tracking-wide">Abyan Ammar Zaki</h1>
          <ul className="flex space-x-6">
            <li><a href="#home" className="hover:text-teal-400 transition">Home</a></li>
            <li><a href="#profile" className="hover:text-teal-400 transition">Profile</a></li>
            <li><a href="#contact" className="hover:text-teal-400 transition">Contact</a></li>
          </ul>
        </div>
      </nav>

      <main className="container mx-auto p-6 space-y-12 mt-10">
        <section id="home" className="w-full">
          <h2 className="text-3xl font-bold text-center mb-8 text-white tracking-wide">Counter Program (UseEffect & UseState)</h2>
          <div className="flex flex-col w-full h-[400px] md:h-[600px] rounded-[24px] overflow-hidden shadow-2xl bg-[#9ba1a0]">
            <div className="flex flex-1 justify-center items-center">
              <span className="text-[150px] md:text-[300px] font-bold text-[#353a3b] leading-none tracking-tighter">
                {count}
              </span>
            </div>
            
            <div className="flex h-[100px] md:h-[150px] gap-2 md:gap-4 w-full bg-[#9ba1a0]">
              <button 
                onClick={() => setCount(count + 1)} 
                className="w-1/4 bg-[#e0d3b6] text-[#353a3b] text-[60px] md:text-[100px] font-black flex justify-center items-center hover:brightness-95 transition-all"
              >
                +
              </button>
              
              <button 
                onClick={() => setCount(count - 1)} 
                className="w-1/4 bg-[#e0d3b6] text-[#353a3b] text-[80px] md:text-[140px] font-black flex justify-center items-center pb-2 md:pb-5 hover:brightness-95 transition-all"
              >
                -
              </button>
              
              <button 
                onClick={() => setCount(0)} 
                className="w-1/2 bg-[#eb4e44] text-[#e0d3b6] text-[40px] md:text-[75px] font-bold flex justify-center items-center hover:brightness-110 transition-all"
              >
                Reset
              </button>
            </div>
          </div>
        </section>

        <section id="profile" className="mt-20">
          <h2 className="text-3xl font-bold text-center mb-8 text-white tracking-wide">Data Fetching</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {response.results.map((item) => (
              <div key={item.id} className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col">
                <img 
                  src={`${item.image}?random=${item.id}`} 
                  alt={item.title} 
                  className="w-full h-48 object-cover" 
                />
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="font-bold text-lg mb-3 text-slate-800 capitalize leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm flex-grow whitespace-pre-line">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}