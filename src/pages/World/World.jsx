import React, { useState, useEffect, useRef, useMemo } from "react";
import "./World.css";

// Diverse Global & Indian Languages for "Happy Birthday Venkat"
const translations = [
  { lang: "Telugu", text: "పుట్టినరోజు శుభాకాంక్షలు వెంకట్" },
  { lang: "English", text: "Happy Birthday Venkat" },
  { lang: "Hindi", text: "जन्मदिन मुबारक हो वेंकट" },
  { lang: "Tamil", text: "பிறந்தநாள் வாழ்த்துக்கள் வெங்கட்" },
  { lang: "Kannada", text: "ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು ವೆಂಕಟ್" },
  { lang: "Malayalam", text: "ജന്മദിനാശംസകൾ വെങ്കട്ട്" },
  { lang: "Sanskrit", text: "जन्मदिनशुभाशयाः वेङ्कट" },
  { lang: "Marathi", text: "वाढदिवसाच्या शुभेच्छा वेंकट" },
  { lang: "Bengali", text: "শুভ জন্মদিন ভেঙ্কট" },
  { lang: "Gujarati", text: "જન્મદિવસની શુભેચ્છા વેંકટ" },
  { lang: "Punjabi", text: "ਜਨਮਦਿਨ ਮੁਬਾਰਕ ਵੈਂਕਟ" },
  { lang: "Odia", text: "ଜନ୍ମଦିନର ଶୁଭେଚ୍ଛା ଭେଙ୍କଟ" },
  { lang: "Assamese", text: "জন্মদিনৰ শুভেচ্ছা ভেংকট" },
  { lang: "Urdu", text: "سالگرہ مبارک ہو وینکٹ" },
  { lang: "Spanish", text: "¡Feliz Cumpleaños Venkat!" },
  { lang: "French", text: "Joyeux Anniversaire Venkat" },
  { lang: "German", text: "Alles Gute zum Geburtstag Venkat" },
  { lang: "Italian", text: "Buon Compleanno Venkat" },
  { lang: "Portuguese", text: "Feliz Aniversário Venkat" },
  { lang: "Russian", text: "С Днём Рождения, Венкат" },
  { lang: "Japanese", text: "お誕生日おめでとう、ヴェンカット" },
  { lang: "Korean", text: "생일 축하해요, 벤캇" },
  { lang: "Mandarin Chinese", text: "生日快乐，文卡特" },
  { lang: "Arabic", text: "عيد ميلاد سعيد فينكات" },
  { lang: "Turkish", text: "Doğum Günün Kutlu Olsun Venkat" },
  { lang: "Dutch", text: "Gelukkige Verjaardag Venkat" },
  { lang: "Greek", text: "Χρόνια Πολλά Βένκατ" },
  { lang: "Swedish", text: "Grattis på födelsedagen Venkat" },
  { lang: "Norwegian", text: "Gratulerer med dagen Venkat" },
  { lang: "Danish", text: "Tillykke med fødselsdagen Venkat" },
  { lang: "Finnish", text: "Hyvää syntymäpäivää Venkat" },
  { lang: "Polish", text: "Wszystkiego najlepszego Venkat" },
  { lang: "Czech", text: "Všechno nejlepší k narozeninám Venkat" },
  { lang: "Hungarian", text: "Boldog születésnapot Venkat" },
  { lang: "Romanian", text: "La mulți ani Venkat" },
  { lang: "Persian", text: "تولدت مبارک ونکات" },
  { lang: "Thai", text: "สุขสันต์วันเกิด เวนกัท" },
  { lang: "Vietnamese", text: "Chúc Mừng Sinh Nhật Venkat" },
  { lang: "Indonesian", text: "Selamat Ulang Tahun Venkat" },
  { lang: "Malay", text: "Selamat Hari Lahir Venkat" },
  { lang: "Filipino", text: "Maligayang Kaarawan Venkat" },
  { lang: "Swahili", text: "Heri ya Siku ya Kuzaliwa Venkat" },
  { lang: "Zulu", text: "Usuku Oluhle Lokuzalwa Venkat" },
  { lang: "Hawaiian", text: "Hauʻoli Lā Hānau Venkat" },
  { lang: "Irish", text: "Lá breithe sona duit Venkat" },
  { lang: "Welsh", text: "Penblwydd Hapus Venkat" },
  { lang: "Icelandic", text: "Til hamingju með afmælið Venkat" },
  { lang: "Nepali", text: "जन्मदिनको शुभकामना वेंकट" },
  { lang: "Lao", text: "ສຸກສັນວັນເກີດ ເວັນກັດ" },
  { lang: "Mongolian", text: "Төрсөн өдрийн мэнд хүргэе Венкат" },
  { lang: "Kazakh", text: "Туған күніңмен Венкат" },
  { lang: "Uzbek", text: "Tug'ilgan kuningiz bilan Venkat" },
  { lang: "Georgian", text: "გილოცავ დაბადების დღეს ვენკატ" },
  { lang: "Armenian", text: "Ծնունդդ շնորհավոր Վենկատ" },
  { lang: "Azerbaijani", text: "Ad günün mübarək Venkat" },
  { lang: "Amharic", text: "መልካም ልደት ቬንካት" },
  { lang: "Yoruba", text: "Ẹ ku ọjọ ibi Venkat" },
  { lang: "Hausa", text: "Barka da ranar haihuwa Venkat" },
  { lang: "Maori", text: "Rā Whānau Ki A Koe Venkat" },
  { lang: "Samoan", text: "Manuia lou aso fanau Venkat" },
  { lang: "Latin", text: "Felix Dies Natalis Venkat" },
  { lang: "Esperanto", text: "Feliĉan Naskiĝtagon Venkat" },
  { lang: "Catalan", text: "Feliç Aniversari Venkat" },
  { lang: "Basque", text: "Zorionak Venkat" },
  { lang: "Galician", text: "Feliz Aniversario Venkat" },
  { lang: "Croatian", text: "Sretan rođendan Venkat" },
  { lang: "Bulgarian", text: "Честит рожден ден Венкат" },
  { lang: "Slovak", text: "Všetko najlepšie k narodeninám Venkat" },
  { lang: "Slovenian", text: "Vse najboljše za rojstni dan Venkat" },
  { lang: "Lithuanian", text: "Su gimtadieniu Venkat" },
  { lang: "Latvian", text: "Daudz laimes dzimšanas dienā Venkat" },
  { lang: "Estonian", text: "Palju õnne sünnipäevaks Venkat" },
  { lang: "Albanian", text: "Gëzuar ditëlindjen Venkat" },
  { lang: "Maltese", text: "Għeluq sninek it-tajjeb Venkat" },
  { lang: "Luxembourgish", text: "Alles Guddes fir däi Gebuertsdag Venkat" },
  { lang: "Afrikaans", text: "Gelukkige Verjaarsdag Venkat" },
  { lang: "Somali", text: "Dhalasho wanaagsan Venkat" },
  { lang: "Malagasy", text: "Tratry ny tsingerintaona nahaterahana Venkat" },
  { lang: "Shona", text: "Bhavhadhe rakanaka Venkat" },
];

const neonColors = [
  "#FF6B6B", "#FFD93D", "#6BCB77", "#4D96FF", "#FF6EC7",
  "#00F5D4", "#FEE440", "#F15BB5", "#9B5DE5", "#00BBF9",
  "#FF9F1C", "#2EC4B6", "#E71D36", "#FFBE0B", "#FB5607",
  "#FF006E", "#8338EC", "#3A86FF", "#AACC00", "#FF85A1"
];

// 5 Non-Overlapping Zones so 5 languages look clean & readable simultaneously
const screenZones = [
  { top: "9%", left: "6%", textAlign: "left" }, // Top Left
  { top: "13%", right: "6%", textAlign: "right" }, // Top Right
  { top: "48%", left: "50%", transform: "translate(-50%, -50%)", textAlign: "center" }, // Center
  { bottom: "13%", left: "6%", textAlign: "left" }, // Bottom Left
  { bottom: "9%", right: "6%", textAlign: "right" }, // Bottom Right
];

const BATCH_SIZE = 5;
const STEP_DURATION = 1500; // 1.5 seconds per batch
const bgMusic = "/music/world-bgm.mp3";

export default function World({ onNext, onContinue }) {
  const [batchIndex, setBatchIndex] = useState(0);
  const audioRef = useRef(null);

  const goToNextPage = () => {
    if (onNext) onNext();
    else if (onContinue) onContinue();
  };

  // Auto-play background music in loop
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.play().catch(() => {
      const unlockAudio = () => {
        audio.play().catch(() => {});
        window.removeEventListener("pointerdown", unlockAudio);
      };
      window.addEventListener("pointerdown", unlockAudio);
    });

    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, []);

  // Current 5 languages + shuffled positions & distinct colors
  const currentBatch = useMemo(() => {
    const start = batchIndex * BATCH_SIZE;
    const slice = translations.slice(start, start + BATCH_SIZE);

    const shuffledZones = [...screenZones].sort(() => Math.random() - 0.5);
    const shuffledColors = [...neonColors].sort(() => Math.random() - 0.5);

    return slice.map((item, i) => ({
      ...item,
      pos: shuffledZones[i % shuffledZones.length],
      color: shuffledColors[i % shuffledColors.length],
    }));
  }, [batchIndex]);

  // Timer: 1.5s per 5-language batch -> auto-advance to next page
  useEffect(() => {
    const totalBatches = Math.ceil(translations.length / BATCH_SIZE);

    if (batchIndex >= totalBatches - 1) {
      const finalTimer = setTimeout(() => {
        goToNextPage();
      }, STEP_DURATION);
      return () => clearTimeout(finalTimer);
    }

    const timer = setTimeout(() => {
      setBatchIndex((prev) => prev + 1);
    }, STEP_DURATION);

    return () => clearTimeout(timer);
  }, [batchIndex]);

  return (
    <div className="world-container">
      {/* Background Loop Audio */}
      <audio ref={audioRef} src={bgMusic} loop preload="auto" />

      {/* 5 Simultaneous Animated Birthday Wishes */}
      {currentBatch.map((item, idx) => (
        <div
          key={`${batchIndex}-${idx}`}
          className="world-wish-box"
          style={{
            ...item.pos,
            color: item.color,
            textShadow: `0 0 18px ${item.color}88`,
            animationDelay: `${idx * 0.08}s`,
          }}
        >
          <span className="wish-lang-tag">{item.lang}</span>
          <h1 className="wish-main-text">{item.text}</h1>
        </div>
      ))}
    </div>
  );
}