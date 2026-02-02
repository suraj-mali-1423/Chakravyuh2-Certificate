"use client";
import { useRef, useState, useEffect } from "react";
import { jsPDF } from "jspdf";

export default function Certificate() {
  const canvasRef = useRef(null);
  const [formData, setFormData] = useState({ name: "", theme: "" });
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleGenerate = async () => {
    if (!formData.name) return alert("Please enter a name!");
    setIsGenerating(true);

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const img = new Image();
    img.src = "/certificate.png";
    img.crossOrigin = "anonymous";

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;

      ctx.drawImage(img, 0, 0);

      ctx.textAlign = "center";
      ctx.fillStyle = "#000000";

      ctx.font = "50px 'Great Vibes', cursive";
      ctx.fillText(formData.name, canvas.width / 2 + 80, canvas.height / 2 + 10);

      ctx.font = "italic 35px 'Great Vibes', cursive";
      ctx.fillText(
        `For participating in ${formData.theme}`,
        canvas.width / 2 + 300,
        canvas.height / 2 + 75
      );

      const imgData = canvas.toDataURL("image/png");
      const orientation = canvas.width > canvas.height ? "l" : "p";
      const pdf = new jsPDF({
        orientation: orientation,
        unit: "px",
        format: [canvas.width, canvas.height],
      });

      pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
      pdf.save(`${formData.name.replace(/\s+/g, "_")}_Certificate.pdf`);

      setIsGenerating(false);
    };
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-blue-100 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/50">
        <div className="text-center mb-10">
          <div className="inline-block p-3 rounded-full bg-indigo-50 mb-4">
            <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-2.06 3.42 3.42 0 014.438 0c.699.699 1.511 1.25 1.946 2.06 1.144 2.176 3.65 3.12 5.344 1.838a3.42 3.42 0 010 4.876c-1.282 1.282-1.282 3.356 0 4.638a3.42 3.42 0 01-5.344 1.838c-.435.81-1.247 1.36-1.946 2.06a3.42 3.42 0 01-4.438 0c-.699-.699-1.511-1.25-1.946-2.06-1.144-2.176-3.65-3.12-5.344-1.838a3.42 3.42 0 010-4.876c1.282-1.282 1.282-3.356 0-4.638a3.42 3.42 0 015.344-1.838z" />
            </svg>
          </div>
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
            Certificate <span className="text-indigo-600">Studio</span>
          </h1>
        </div>

        <div className="space-y-6">
          <div className="group">
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1 ml-1">Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="e.g. Alex Rivers"
              className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-100 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-gray-800"
            />
          </div>

          <div className="group">
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1 ml-1">Hackathon Theme</label>
            <input
              type="text"
              name="theme"
              value={formData.theme}
              onChange={handleInputChange}
              placeholder="e.g. Future of Web3"
              className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-100 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-gray-800"
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full bg-gray-900 hover:bg-indigo-600 text-white font-bold py-4 rounded-xl shadow-xl transition-all transform active:scale-95 disabled:bg-gray-400"
          >
            {isGenerating ? "Crafting your PDF..." : "Generate PDF"}
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
          <span className="text-[10px] text-gray-400 font-medium tracking-[0.2em] uppercase">Verified Document Export</span>
        </div>

        <canvas ref={canvasRef} className="hidden"></canvas>
      </div>
    </div>
  );
}
