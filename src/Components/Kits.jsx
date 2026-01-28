import React, { useState, useEffect } from "react";

/* ===================== KITS DATA ===================== */
const kitsData = {
  IOT: [
    {
      id: 1,
      name: "WHIZ IOT",
      type: "image",
      src: "/Level - 6 (IOT Kit).jpg",
      description:
        "Internet of Things (IoT) training kit designed for building smart devices and connected solutions such as smart homes, automated farms, and industrial sensor systems.",
      grades: [
        "IDEAL FOR GRADES 10–12",
        "HANDS-ON DIGITAL TRANSFORMATION LEARNING",
        "INTRODUCTION TO IOT AND CONNECTED DEVICES",
      ],
    },
    {
      id: 2,
      name: "WHIZ BT",
      type: "image",
      src: "/Level - 7 (IOT Kit).jpg",
      description:
        "Bluetooth-enabled advanced training kit designed for wireless communication, smart automation, and real-world IoT and robotics projects.",
      grades: [
        "IDEAL FOR GRADES 7–9",
        "SMART AUTOMATION AND DATA MONITORING",
        "REAL-WORLD IOT & ROBOTICS PROJECT EXPERIENCE",
      ],
    },
  ],

  WHIZROBO: [
    {
      id: 3,
      name: "WHIZ BUILDER",
      type: "image",
      src: "/WHIZ builder (2).jpg",
      description:
        "Entry-level robotics kit designed for young learners to build simple robots and understand basic circuits.",
      grades: [
        "IDEAL FOR GRADES 1–2",
        "BASIC ROBOT BUILDING AND CIRCUITS",
        "FOUNDATION FOR STEM LEARNING",
      ],
    },
    {
      id: 4,
      name: "WHIZ CREATOR",
      type: "image",
      src: "/Whiz Creator.jpg",
      description:
        "Modular STEM learning kit to explore electronics, sensors, and creative robotics projects.",
      grades: [
        "IDEAL FOR GRADES 3–4",
        "CREATIVE ROBOTICS AND CODING",
        "SUITED FOR CODING CLUBS",
      ],
    },
    {
      id: 5,
      name: "WHIZ BOX",
      type: "image",
      src: "/WHIZ BOX.jpg",
      description:
        "All-in-one robotics and electronics experimentation box with built-in sensors and displays.",
      grades: [
        "IDEAL FOR GRADES 3–5",
        "PERFECT FOR CLASSROOM DEMOS",
        "ELECTRONICS & CODING BASICS",
      ],
    },
    {
      id: 6,
      name: "WHIZ INNOVATOR",
      type: "image",
      src: "/Whiz Innovator (1).jpg",
      description:
        "Advanced STEM kit featuring wireless modules, programmable boards, and AI training activities.",
      grades: [
        "IDEAL FOR GRADES 6–7",
        "INTERMEDIATE ROBOTICS PROJECTS",
        "AI & SMART AUTOMATION",
      ],
    },
    {
      id: 7,
      name: "WHIZ INVENTOR",
      type: "image",
      src: "/WHIZ INVENTOR.jpg",
      description:
        "Inventor’s kit focused on prototyping, mechanical design, and competitive robotics.",
      grades: [
        "IDEAL FOR GRADES 8–9",
        "COMPETITIVE ROBOTICS",
        "ADVANCED PROTOTYPING",
      ],
    },
  ],
};

/* ===================== COMPONENT ===================== */
const Kits = () => {
  const [selectedKit, setSelectedKit] = useState("WHIZROBO");
  const [selectedItem, setSelectedItem] = useState(kitsData.WHIZROBO[0]);

  useEffect(() => {
    setSelectedItem(kitsData[selectedKit][0]);
  }, [selectedKit]);

  const handleImageError = (e) => {
    e.target.src = "/images/placeholder.png";
  };

  return (
    <div
      className="w-full min-h-screen bg-white font-sans"
      style={{ fontFamily: "Montserrat, sans-serif" }}
    >
      {/* ===================== KIT SELECTOR ===================== */}
      <div className="flex gap-3 overflow-x-auto p-4 sticky top-0 z-50 bg-white border-b">
        {Object.keys(kitsData).map((kit) => (
          <button
            key={kit}
            onClick={() => setSelectedKit(kit)}
            className={`px-5 py-3 rounded-full font-semibold transition-all whitespace-nowrap ${
              selectedKit === kit
                ? "bg-[#EC7B21] text-white"
                : "border border-[#EC7B21] text-black hover:bg-[#EC7B21] hover:text-white"
            }`}
          >
            {kit} KITS
          </button>
        ))}
      </div>

      {/* ===================== MAIN LAYOUT ===================== */}
      <div className="flex flex-col md:flex-row gap-6 p-6">
        {/* ===================== SIDEBAR ===================== */}
        <aside
          className="
            md:w-72
            bg-white
            rounded-xl
            shadow
            p-4
            flex
            md:flex-col
            gap-4
            overflow-x-auto
            md:overflow-y-auto
            md:sticky
            md:top-24
            max-h-[calc(100vh-6rem)]
          "
        >
          {kitsData[selectedKit].map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className={`cursor-pointer flex flex-col items-center p-3 rounded-xl transition ${
                selectedItem.id === item.id
                  ? "bg-[#fff5ee] border-2 border-[#EC7B21]"
                  : "hover:bg-[#fff5ee]"
              }`}
            >
              <div className="w-24 h-24 rounded-full overflow-hidden border border-[#EC7B21]">
                <img
                  src={item.src}
                  alt={item.name}
                  className="w-full h-full object-cover"
                  onError={handleImageError}
                />
              </div>
              <span className="mt-2 font-semibold text-center">
                {item.name}
              </span>
            </div>
          ))}
        </aside>

        {/* ===================== CONTENT (IMAGE UNCHANGED) ===================== */}
        <section className="flex-1 grid grid-cols-1  mt-0 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-1">{selectedItem.name}</h2>
            <p className="text-lg mb-6">{selectedItem.description}</p>
            <ul className="space-y-3">
              {selectedItem.grades.map((g, i) => (
                <li
                  key={i}
                  className="text-[#EC7B21] font-semibold border-l-4 pl-3 border-[#EC7B21]"
                >
                  {g}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-center">
            <img
              src={selectedItem.src}
              alt={selectedItem.name}
              className="w-full max-w-md max-h-[400px] object-contain rounded-2xl shadow-lg"
              onError={handleImageError}
            />
          </div>
        </section>
      </div>
    </div>
  );
};

export default Kits;
