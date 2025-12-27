
import React, { useEffect, useState } from "react";

const urlData = [
  {
    lable: "Illustration",
    value: "illustration",
    url: "https://api.dicebear.com/7.x/avataaars/svg?seed=",
  },
  {
    lable: "Cartoon",
    value: "cartoon",
    url: "https://api.dicebear.com/7.x/adventurer/svg?seed=",
  },
  {
    lable: "Sketchy",
    value: "sketchy",
    url: "https://api.dicebear.com/7.x/croodles/svg?seed=",
  },
  {
    lable: "Robots",
    value: "robots",
    url: "https://api.dicebear.com/7.x/bottts/svg?seed=",
  },
  {
    lable: "Art",
    value: "art",
    url: "https://api.dicebear.com/7.x/pixel-art/svg?seed=",
  },
  {
    lable: "Male",
    value: "male",
    url: "https://randomuser.me/api/portraits/men/",
  },
  {
    lable: "Female",
    value: "female",
    url: "https://randomuser.me/api/portraits/women/",
  },
];

const App = () => {
  const [value, setValue] = useState("robots");
  const [src, setSrc] = useState("");

  const randomImageGenerator = () => {
    return Math.floor(Math.random() * 99) + 1;
  };

  const generateImageUrl = () => {
    const image = urlData.find((obj) => obj.value === value);
    if (!image) return;

    let finalUrl = "";

    if (value === "male" || value === "female") {
      finalUrl = `${image.url}${randomImageGenerator()}.jpg`;
    } else {
      finalUrl = `${image.url}${randomImageGenerator()}`;
    }

    setSrc(finalUrl);
  };

  const copyImageUrl = (url) => {
    if (!url) return;
    navigator.clipboard.writeText(url);
  };

  const download = (url) => {
    if (!url) return;
    const a = document.createElement("a");
    a.href = url;
    a.download = `${Date.now()}.jpg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  useEffect(() => {
    generateImageUrl();
  }, [value]);

  const handleChange = (e) => {
    setValue(e.target.value);
  };

  return (
    <div className="h-screen bg-slate-900 flex justify-center items-center">
      <div className="h-110 w-100 bg-slate-800 flex flex-col items-center gap-2 p-5 rounded-xl">
        <img
          src={
            src ||
            "https://img.freepik.com/premium-vector/man-avatar-profile-picture-isolated-background-avatar-profile-picture-man_1293239-4841.jpg"
          }
          alt=""
          className="rounded-full h-30 w-30"
        />

        <h1 className="text-white text-3xl">Avatar Generator</h1>
        <p className="text-gray-500">
          Generate unlimited avatars for your website
        </p>

        <select
          onChange={handleChange}
          value={value}
          className="bg-gray-700 p-3 w-80 rounded-xl text-white"
        >
          {urlData.map((item, index) => (
            <option key={index} value={item.value}>
              {item.lable}
            </option>
          ))}
        </select>

        <div className="bg-gray-700 p-2 w-80 rounded-xl text-xs text-white break-all">
          {src}
        </div>

        <div className="flex gap-3">
          <button
            className="bg-orange-700 p-4 mt-4 rounded-xl"
            onClick={generateImageUrl}
          >
            ↗ Change
          </button>

          <button
            className="bg-green-700 p-4 mt-4 rounded-xl"
            onClick={() => download(src)}
          >
            ↗ Download
          </button>

          <button
            className="bg-orange-700 p-4 mt-4 rounded-xl"
            onClick={() => copyImageUrl(src)}
          >
            ↗ Copy
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;




































































// import { useState } from "react";

// const App = () => {
//   const [style, setStyle] = useState("avataaars");
//   const [seed, setSeed] = useState(Math.random().toString(36).substring(2));

//   const avatarUrl = `https://api.dicebear.com/8.x/${style}/svg?seed=${seed}`;

//   // ✅ New Avatar
//   const handleChange = () => {
//     setSeed(Math.random().toString(36).substring(2));
//   };

//   // ✅ Download Avatar
//   const handleDownload = async () => {
//     const res = await fetch(avatarUrl);
//     const svgText = await res.text();

//     const blob = new Blob([svgText], { type: "image/svg+xml" });
//     const url = window.URL.createObjectURL(blob);

//     const a = document.createElement("a");
//     a.href = url;
//     a.download = "avatar.svg";
//     a.click();
//   };

//   // ✅ Copy Avatar Link
//   const handleCopy = () => {
//     navigator.clipboard.writeText(avatarUrl);
//     alert("Avatar URL Copied ✅");
//   };

//   return (
//     <div className="h-screen bg-slate-900 flex justify-center items-center">
//       <div className="bg-slate-800 flex flex-col items-center gap-4 p-6 rounded-xl w-[360px] text-center">

//         <img
//           src={avatarUrl}
//           alt="avatar"
//           className="rounded-full h-36 w-36 bg-white"
//         />

//         <h1 className="text-white text-2xl font-bold">
//           Ultimate Avatar Generator
//         </h1>

//         <p className="text-gray-400 text-sm">
//           Choose from multiple premium avatar styles
//         </p>

//         {/* ✅ MANY AVATAR OPTIONS */}
//         <select
//           className="bg-gray-700 text-white p-3 w-full rounded-xl outline-none"
//           onChange={(e) => setStyle(e.target.value)}
//         >
//           <option value="avataaars">Human (Avataaars)</option>
//           <option value="adventurer">Adventure</option>
//           <option value="adventurer-neutral">Adventure Neutral</option>
//           <option value="bottts">Robot</option>
//           <option value="pixel-art">Pixel Art</option>
//           <option value="pixel-art-neutral">Pixel Neutral</option>
//           <option value="fun-emoji">Emoji</option>
//           <option value="icons">Icons</option>
//           <option value="identicon">Identicon</option>
//           <option value="lorelei">Lorelei</option>
//           <option value="micah">Micah</option>
//           <option value="croodles">Croodles</option>
//           <option value="croodles-neutral">Croodles Neutral</option>
//         </select>

//         <div className="bg-gray-700 text-white p-3 w-full rounded-xl text-xs break-all">
//           {avatarUrl}
//         </div>

//         <div className="flex flex-wrap justify-center gap-3">
//           <button
//             onClick={handleChange}
//             className="bg-orange-700 text-white px-4 py-2 rounded-xl"
//           >
//             🔁 Change
//           </button>

//           <button
//             onClick={handleDownload}
//             className="bg-green-700 text-white px-4 py-2 rounded-xl"
//           >
//             ⬇ Download
//           </button>

//           <button
//             onClick={handleCopy}
//             className="bg-blue-700 text-white px-4 py-2 rounded-xl"
//           >
//             📋 Copy
//           </button>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default App;
