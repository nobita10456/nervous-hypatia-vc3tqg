import React, { useState, useEffect, useRef } from "react";
import {
  Play,
  Square,
  Trophy,
  Flame,
  Coins,
  Calendar,
  Clock,
  Settings,
  MessageSquare,
  Star,
  Gift,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Zap,
  Globe,
  Sparkles,
  ShieldAlert,
  Dices,
  Coffee,
  ListTodo,
  Bot,
  Crown,
  ArrowUp,
  Skull,
  ChevronDown,
  Activity,
  TrendingUp,
  Key,
  X,
  Save,
} from "lucide-react";

// --- STYLES ---
const customStyles = `
  @keyframes floatUp {
    0% { opacity: 0; transform: translateY(20px) scale(0.8); }
    20% { opacity: 1; transform: translateY(0) scale(1.2); }
    80% { opacity: 1; transform: translateY(-40px) scale(1); }
    100% { opacity: 0; transform: translateY(-60px) scale(0.8); }
  }
  .animate-float { animation: floatUp 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards; }
  @keyframes holoShine {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  .holo-card { background-size: 200% 200%; animation: holoShine 3s ease infinite; }
  @keyframes screenShake {
    0% { transform: translate(1px, 1px) rotate(0deg); }
    10% { transform: translate(-1px, -2px) rotate(-1deg); }
    20% { transform: translate(-3px, 0px) rotate(1deg); }
    30% { transform: translate(3px, 2px) rotate(0deg); }
    40% { transform: translate(1px, -1px) rotate(1deg); }
    50% { transform: translate(-1px, 2px) rotate(-1deg); }
    60% { transform: translate(-3px, 1px) rotate(0deg); }
    70% { transform: translate(3px, 1px) rotate(-1deg); }
    80% { transform: translate(-1px, -1px) rotate(1deg); }
    90% { transform: translate(1px, 2px) rotate(0deg); }
    100% { transform: translate(1px, -2px) rotate(-1deg); }
  }
  .animate-shake { animation: screenShake 0.4s cubic-bezier(.36,.07,.19,.97) both; }
  .progress-bar-fill { transition: width 0.5s cubic-bezier(0.4, 0, 0.2, 1); }
  @keyframes pulseGlow {
    0%, 100% { box-shadow: 0 0 15px rgba(249, 115, 22, 0.4); }
    50% { box-shadow: 0 0 30px rgba(249, 115, 22, 0.8); }
  }
  .combo-fire { animation: pulseGlow 1.5s infinite; }
`;

// --- I18N DICTIONARY ---
const i18n = {
  vi: {
    appTitle: "KỶ LUẬT THÉP",
    points: "Điểm",
    level: "Cấp",
    streak: "Chuỗi",
    day: "Ngày",
    tasks: "Nhiệm Vụ",
    rewards: "Gacha",
    ai: "AI Hub",
    drawNormal: "Rút Thường",
    drawExtreme: "Thử Thách Khó",
    emptyTasks: "Sạch bóng nhiệm vụ!",
    drawTip: "Rút nhiệm vụ để duy trì combo.",
    start: "LÀM NGAY",
    giveUp: "BỎ CUỘC",
    completeEarly: "HOÀN THÀNH SỚM",
    gachaTitle: "KHO BÁU GIẢI TRÍ",
    gachaSub:
      "Đốt điểm kỷ luật để đổi lấy những giờ phút thăng hoa do AI thiết kế.",
    rollBtn: "RÚT THẺ",
    rolling: "ĐANG NẠP LÕI AI...",
    inventory: "TÚI ĐỒ XẢ HƠI",
    useCard: "DÙNG THẺ",
    aiHubTitle: "Trung Tâm Chỉ Huy AI",
    timePrompt: "Bạn rảnh bao nhiêu giờ?",
    generate: "Tạo Lịch Trình Lớn",
    analyzeProgress: "Phân Tích Tiến Độ",
    aiThinking: "Hệ thống đang nạp dữ liệu...",
    settings: "Cài Đặt API",
    apiKeyStr: "Google Gemini API Key",
    save: "Lưu Cài Đặt",
    close: "Đóng",
    apiHelp: "Nhập Key của bạn vào đây nếu chưa cấu hình cứng trong code.",
    langName: "Tiếng Việt",
  },
};
Object.keys(i18n).forEach((l) => {
  if (l !== "vi" && l !== "en") i18n[l] = { ...i18n.vi, ...i18n[l] };
});

// --- CONFIGURATION ---
const REWARD_TIERS = {
  COMMON: {
    name: "Thường",
    color: "text-slate-300",
    bg: "bg-slate-800/80",
    border: "border-slate-600",
    chance: 50,
    durations: [5, 10],
  },
  UNCOMMON: {
    name: "Khá",
    color: "text-emerald-400",
    bg: "bg-emerald-950/80",
    border: "border-emerald-600",
    chance: 30,
    durations: [15, 20],
  },
  RARE: {
    name: "Hiếm",
    color: "text-blue-400",
    bg: "bg-blue-950/80",
    border: "border-blue-500",
    chance: 12,
    durations: [30, 45],
  },
  EPIC: {
    name: "Cực Hiếm",
    color: "text-fuchsia-400",
    bg: "bg-fuchsia-950/80",
    border: "border-fuchsia-500",
    chance: 6,
    durations: [60, 90],
  },
  LEGENDARY: {
    name: "Huyền Thoại",
    color: "text-yellow-300",
    bg: "bg-gradient-to-br from-yellow-700/80 to-amber-900/80",
    border: "border-yellow-400 shadow-[0_0_20px_rgba(250,204,21,0.5)]",
    chance: 1.8,
    durations: [120],
  },
  MYTHIC: {
    name: "Thần Thoại",
    color: "text-red-100",
    bg: "bg-gradient-to-br from-red-600 via-purple-700 to-rose-900 holo-card",
    border: "border-red-400 shadow-[0_0_30px_rgba(239,68,68,0.7)]",
    chance: 0.2,
    durations: [240],
  },
};

const RANKS = [
  { maxLevel: 5, name: "Tân Binh", icon: Trophy, color: "text-slate-400" },
  { maxLevel: 10, name: "Kẻ Đuổi Bắt", icon: Star, color: "text-emerald-400" },
  { maxLevel: 20, name: "Chiến Binh", icon: Zap, color: "text-blue-400" },
  { maxLevel: 50, name: "Chiến Thần", icon: Crown, color: "text-yellow-400" },
  { maxLevel: 999, name: "Kẻ Hủy Diệt", icon: Flame, color: "text-red-500" },
];

const FALLBACK_TASKS = [
  {
    n: "Chống đẩy (Push-ups) đến khi mỏi",
    d: "Tăng cường sức mạnh cơ bắp và rèn luyện ý chí.",
    diff: 3,
    dur: 5,
  },
  {
    n: "Đọc 1 chương sách phi hư cấu",
    d: "Mở rộng kiến thức và duy trì thói quen học tập.",
    diff: 2,
    dur: 15,
  },
  {
    n: "Plank 2 phút liên tục",
    d: "Thử thách sức chịu đựng của cơ lõi.",
    diff: 3,
    dur: 2,
  },
  {
    n: "Dọn dẹp góc làm việc/học tập",
    d: "Môi trường gọn gàng giúp tâm trí sáng suốt.",
    diff: 1,
    dur: 10,
  },
  {
    n: "Ngồi thiền tập trung vào hơi thở",
    d: "Giảm căng thẳng và tăng sự tập trung.",
    diff: 2,
    dur: 10,
  },
];

// ====================================================================================
// ĐIỀN API KEY VÀO ĐÂY ĐỂ CHẠY TRÊN CODESANDBOX / XUẤT APK
// ====================================================================================
const HARDCODED_API_KEY = "AIzaSyAd9rBFImvoh4_MKidqqkMzD_7Lf0sz8yg";

export default function App() {
  const [lang, setLang] = useState("vi");
  const t = i18n[lang];
  const [langOpen, setLangOpen] = useState(false);

  const [activeTab, setActiveTab] = useState("tasks");

  const [savedApiKey, setSavedApiKey] = useState(
    () => localStorage.getItem("klt_api_key") || ""
  );
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [tempKey, setTempKey] = useState(savedApiKey);

  const [points, setPoints] = useState(100);
  const [level, setLevel] = useState(1);
  const [streak, setStreak] = useState(0);
  const [combo, setCombo] = useState(0);
  const [floatingTexts, setFloatingTexts] = useState([]);
  const [isShaking, setIsShaking] = useState(false);

  const [freeTime, setFreeTime] = useState(2);
  const [tasks, setTasks] = useState([]);
  const [aiMessage, setAiMessage] = useState("");
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  const [activeTask, setActiveTask] = useState(null);
  const [taskTimerRemaining, setTaskTimerRemaining] = useState(0);
  const taskTimerRef = useRef(null);

  const [gachaState, setGachaState] = useState("idle");
  const [gachaResult, setGachaResult] = useState(null);
  const [inventory, setInventory] = useState([]);
  const [activeReward, setActiveReward] = useState(null);
  const [rewardTimerRemaining, setRewardTimerRemaining] = useState(0);
  const rewardTimerRef = useRef(null);

  useEffect(() => {
    if (activeTask && taskTimerRemaining > 0) {
      taskTimerRef.current = setInterval(
        () => setTaskTimerRemaining((prev) => prev - 1),
        1000
      );
    } else if (activeTask && taskTimerRemaining <= 0) handleTaskComplete();
    return () => clearInterval(taskTimerRef.current);
  }, [activeTask, taskTimerRemaining]);

  useEffect(() => {
    if (activeReward && rewardTimerRemaining > 0) {
      rewardTimerRef.current = setInterval(
        () => setRewardTimerRemaining((prev) => prev - 1),
        1000
      );
    } else if (activeReward && rewardTimerRemaining <= 0)
      handleRewardComplete();
    return () => clearInterval(rewardTimerRef.current);
  }, [activeReward, rewardTimerRemaining]);

  const playSound = (type) => {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === "complete") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(523.25, ctx.currentTime);
      osc.frequency.setValueAtTime(880, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.5, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.5);
    } else if (type === "fail") {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(200, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(50, ctx.currentTime + 0.5);
      gain.gain.setValueAtTime(0.5, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.5);
    } else if (type === "charge") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(100, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 1.5);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 1.5);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 1.5);
    }
  };

  const getCurrentRank = () =>
    RANKS.find((r) => level <= r.maxLevel) || RANKS[RANKS.length - 1];
  const getComboMultiplier = () => 1 + combo * 0.1;
  const getExpProgress = () =>
    Math.max(0, Math.min(100, (points / (level * 1000)) * 100));

  const triggerShake = () => {
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 500);
  };

  const spawnFloatingText = (text, type = "success") => {
    const id = Date.now() + Math.random();
    setFloatingTexts((prev) => [...prev, { id, text, type }]);
    setTimeout(
      () => setFloatingTexts((prev) => prev.filter((t) => t.id !== id)),
      1500
    );
  };

  const calculatePoints = (duration, difficulty, success = true) => {
    const diffMultiplier = [1, 1.5, 2.5, 4, 6][difficulty - 1];
    const base = duration * diffMultiplier * 2;
    if (success) return Math.floor(base * getComboMultiplier());
    return Math.floor(-(base * 1.5));
  };

  const handleSaveSettings = () => {
    const key = tempKey.trim();
    setSavedApiKey(key);
    localStorage.setItem("klt_api_key", key);
    setIsSettingsOpen(false);
    spawnFloatingText("ĐÃ LƯU!", "success");
  };

  const callGeminiAPI = async (prompt, silent = false, isJson = false) => {
    if (!silent) setIsLoadingAi(true);

    // Ưu tiên dùng HARDCODED_API_KEY, nếu không có mới dùng savedApiKey
    const activeKey = HARDCODED_API_KEY || savedApiKey.trim();
    const model = activeKey
      ? "gemini-1.5-flash"
      : "gemini-2.5-flash-preview-09-2025";
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${activeKey}`;

    const payload = {
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.9 },
    };

    let retries = 2;
    let delay = 1000;

    while (retries >= 0) {
      try {
        const response = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          const errorText = await response.text();
          let errorMsg = errorText;
          try {
            const errJson = JSON.parse(errorText);
            errorMsg = errJson.error.message;
          } catch (e) {}
          throw new Error(`Mã lỗi ${response.status}: ${errorMsg}`);
        }

        const data = await response.json();
        let text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";

        if (isJson && text) {
          const startArr = text.indexOf("[");
          const endArr = text.lastIndexOf("]");
          if (startArr !== -1 && endArr !== -1) {
            text = text.substring(startArr, endArr + 1);
          } else {
            const startObj = text.indexOf("{");
            const endObj = text.lastIndexOf("}");
            if (startObj !== -1 && endObj !== -1) {
              text = text.substring(startObj, endObj + 1);
            }
          }
        }

        if (!silent) setIsLoadingAi(false);
        return text;
      } catch (e) {
        console.error("API Error:", e);
        if (retries === 0) {
          if (!silent) {
            setIsLoadingAi(false);
            setAiMessage(`❌ Google API từ chối: ${e.message}`);
          }
          return null;
        }
        retries--;
        await new Promise((resolve) => setTimeout(resolve, delay));
        delay *= 2;
      }
    }
  };

  const getFallbackTask = (diff, isExtreme) => {
    const pool = FALLBACK_TASKS.filter((t) =>
      isExtreme ? t.diff >= 4 : t.diff === diff || Math.abs(t.diff - diff) <= 1
    );
    const chosen =
      pool.length > 0
        ? pool[Math.floor(Math.random() * pool.length)]
        : FALLBACK_TASKS[0];
    return {
      id: `fb_${Date.now()}`,
      name: chosen.n,
      duration: chosen.dur,
      difficulty: chosen.diff,
      description: chosen.d + " (Dự phòng do lỗi API)",
    };
  };

  const loadFallbackSchedule = () => {
    const fallbackTasks = [
      getFallbackTask(2, false),
      getFallbackTask(3, false),
      getFallbackTask(4, false),
    ];
    setTasks(fallbackTasks);
    setActiveTab("tasks");
  };

  const drawRandomTask = async (isExtreme = false) => {
    setIsLoadingAi(true);
    setAiMessage(
      isExtreme
        ? "🔥 CẢNH BÁO: Đang nạp thử thách tử thần..."
        : "🎲 Đang xoay khối ru-bích nhiệm vụ..."
    );

    let diff = isExtreme
      ? 5
      : Math.random() > 0.7
      ? 4
      : Math.random() > 0.4
      ? 3
      : 2;

    const randomSeed = Math.floor(Math.random() * 999999);
    const prompt = `[Seed: ${randomSeed}] Tạo 1 nhiệm vụ rèn luyện bản thân cực cuốn hút, KHÔNG TRÙNG LẶP. 
    Độ khó ${diff}/5. ${isExtreme ? "Thử thách cực độ." : ""} 
    Trả về DUY NHẤT một mảng JSON (không có chữ nào khác): [{"id": "t_${Date.now()}", "name": "Tên nhiệm vụ", "duration": 15, "difficulty": ${diff}, "description": "Lý do"}]`;

    let aiText = await callGeminiAPI(prompt, true, true);
    let newTask;

    if (aiText) {
      try {
        const parsedArr = JSON.parse(aiText);
        newTask = parsedArr[0];
      } catch (e) {
        console.error("Lỗi JSON:", e);
        newTask = getFallbackTask(diff, isExtreme);
      }
    } else {
      newTask = getFallbackTask(diff, isExtreme);
    }

    setTimeout(() => {
      setTasks((prev) => [newTask, ...prev]);
      if (!newTask.description.includes("Dự phòng")) {
        setAiMessage(
          isExtreme
            ? `💀 THỬ THÁCH ĐÃ ĐẾN! Hoàn thành để bứt phá!`
            : `✨ Đã chốt nhiệm vụ ${diff}⭐ ngẫu nhiên!`
        );
      }
      setIsLoadingAi(false);
      setActiveTab("tasks");
    }, 500);
  };

  const analyzeProgress = async () => {
    setIsLoadingAi(true);
    setAiMessage(t.aiThinking || "Đang phân tích dữ liệu...");
    const prompt = `[Seed: ${Math.random()}] Tôi là người dùng ứng dụng Kỷ Luật Thép. 
    Chỉ số: Cấp độ ${level}, Điểm kỷ luật ${points}, Chuỗi duy trì ${streak} ngày, Combo hiện tại ${combo}.
    Đóng vai một AI huấn luyện viên (nghiêm khắc nhưng truyền cảm hứng). Đánh giá tiến bộ và đưa ra lộ trình theo: 
    1. 🌞 Đánh giá Từng ngày
    2. 🌙 Mục tiêu Từng tháng
    3. ⭐ Tầm nhìn Từng năm
    Trình bày rõ ràng, dùng emoji, không bọc bằng markdown json. Ngôn ngữ: Tiếng Việt.`;

    const res = await callGeminiAPI(prompt, false, false);
    if (res) {
      setAiMessage(res);
    }
    setIsLoadingAi(false);
  };

  const handleGenerateSchedule = async () => {
    setIsLoadingAi(true);
    setAiMessage("Đang tính toán lịch trình tối ưu...");

    const randomSeed = Math.floor(Math.random() * 999999);
    const prompt = `[Seed: ${randomSeed}] Tôi rảnh ${freeTime} giờ. Tạo danh sách thói quen tốt. Tổng thời gian xấp xỉ ${
      freeTime * 60
    } phút. Độ khó 1-5. TRẢ VỀ DUY NHẤT một mảng JSON: [{"id": "r_${Date.now()}", "name": "Tên", "duration": số_phút, "difficulty": số_1_đến_5, "description": "Lý do"}].`;

    const res = await callGeminiAPI(prompt, false, true);

    if (res) {
      try {
        const parsedData = JSON.parse(res);
        if (Array.isArray(parsedData) && parsedData.length > 0) {
          setTasks(parsedData);
          setActiveTab("tasks");
          setAiMessage("Tạo lịch trình thành công!");
        } else throw new Error("Empty array");
      } catch (e) {
        setAiMessage(
          `Lỗi xử lý JSON của AI: ${e.message}. Đang nạp lịch trình mẫu...`
        );
        setTimeout(loadFallbackSchedule, 2000);
      }
    } else {
      setTimeout(loadFallbackSchedule, 2000);
    }
  };

  const startTask = (task) => {
    if (activeReward) return spawnFloatingText("ĐANG XẢ HƠI!", "fail");
    setActiveTask(task);
    setTaskTimerRemaining(task.duration * 60);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleTaskComplete = () => {
    playSound("complete");
    clearInterval(taskTimerRef.current);
    const earned = calculatePoints(
      activeTask.duration,
      activeTask.difficulty,
      true
    );
    setPoints((prev) => prev + earned);
    setCombo((prev) => prev + 1);

    spawnFloatingText(`+${earned} ĐIỂM!`, "success");
    if (combo > 0)
      setTimeout(
        () => spawnFloatingText(`COMBO x${combo + 1} 🔥`, "combo"),
        400
      );

    if (points + earned >= level * 1000) {
      setLevel((prev) => prev + 1);
      setTimeout(
        () => spawnFloatingText(`THĂNG CẤP ${level + 1}!`, "level"),
        800
      );
    }

    setTasks((prev) => prev.filter((t) => t.id !== activeTask.id));
    setActiveTask(null);
  };

  const handleTaskGiveUp = () => {
    playSound("fail");
    triggerShake();
    clearInterval(taskTimerRef.current);
    const penalty = calculatePoints(
      activeTask.duration,
      activeTask.difficulty,
      false
    );
    setPoints((prev) => prev + penalty);
    setCombo(0);
    spawnFloatingText(`${penalty} ĐIỂM!`, "fail");
    setTimeout(() => spawnFloatingText(`GÃY COMBO! 💀`, "fail"), 400);
    setTasks((prev) => prev.filter((t) => t.id !== activeTask.id));
    setActiveTask(null);
  };

  const handleRewardComplete = () => {
    playSound("complete");
    clearInterval(rewardTimerRef.current);
    setActiveReward(null);
    spawnFloatingText("HẾT GIỜ XẢ HƠI!", "level");
  };

  const handleRewardGacha = async () => {
    const cost = 250 * Math.max(1, Math.floor(level / 2));
    if (points < cost) return spawnFloatingText(`CẦN ${cost} ĐIỂM!`, "fail");

    setPoints((prev) => prev - cost);
    setGachaState("charging");
    playSound("charge");

    setTimeout(async () => {
      setGachaState("spinning");

      const rand = Math.random() * 100;
      let tierKey = "COMMON";
      let cum = 0;
      for (const [k, v] of Object.entries(REWARD_TIERS)) {
        cum += v.chance;
        if (rand <= cum) {
          tierKey = k;
          break;
        }
      }
      const info = REWARD_TIERS[tierKey];
      const duration =
        info.durations[Math.floor(Math.random() * info.durations.length)];

      const randomSeed = Math.floor(Math.random() * 99999);
      const prompt = `[Seed ngẫu nhiên: ${randomSeed}] Tạo 1 phần thưởng giải trí thư giãn hoàn toàn mới lạ trong ${duration} phút. Độ hiếm: ${info.name}. DUY NHẤT 1 CÂU (dưới 10 từ). Ngôn ngữ: Tiếng Việt.`;
      let resultItem = await callGeminiAPI(prompt, true, false);

      if (!resultItem || resultItem.length > 50) {
        const fallbacks = [
          "Nghe Podcast Chill",
          "Xem 1 tập Anime",
          "Cày rank 1 ván",
          "Nằm dài trên giường",
          "Pha một ly trà nóng",
          "Đọc truyện tranh",
          "Đi dạo hít thở",
        ];
        resultItem = fallbacks[Math.floor(Math.random() * fallbacks.length)];
      } else {
        resultItem = resultItem.replace(/["'*]/g, "").trim();
      }

      const result = {
        id: `rew_${Date.now()}`,
        tier: tierKey,
        info,
        item: resultItem,
        duration,
      };

      setTimeout(() => {
        setGachaResult(result);
        setInventory((prev) => [result, ...prev]);
        setGachaState("revealed");
        if (tierKey === "MYTHIC" || tierKey === "LEGENDARY") triggerShake();
        playSound("complete");
      }, 1500);
    }, 1500);
  };

  const formatTime = (sec) =>
    `${Math.floor(sec / 60)
      .toString()
      .padStart(2, "0")}:${(sec % 60).toString().padStart(2, "0")}`;
  const RankIcon = getCurrentRank().icon;
  const isFireCombo = combo >= 3;

  return (
    <div
      className={`min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500/30 pb-24 overflow-x-hidden relative ${
        isShaking ? "animate-shake" : ""
      }`}
    >
      <style>{customStyles}</style>

      {/* MODAL SETTINGS */}
      {isSettingsOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-slate-700 shadow-2xl rounded-3xl w-full max-w-md p-6 relative">
            <button
              onClick={() => setIsSettingsOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition"
            >
              <X size={24} />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="bg-indigo-500/20 p-3 rounded-2xl text-indigo-400">
                <Settings size={28} />
              </div>
              <h2 className="text-2xl font-black text-white">{t.settings}</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-bold text-slate-300 mb-2 flex items-center gap-2">
                  <Key size={16} /> {t.apiKeyStr}
                </label>
                <input
                  type="password"
                  value={tempKey}
                  onChange={(e) => setTempKey(e.target.value)}
                  placeholder={
                    HARDCODED_API_KEY
                      ? "Đã được gán cứng trong code"
                      : "Nhập chuỗi AIzaSy..."
                  }
                  disabled={!!HARDCODED_API_KEY}
                  className="w-full bg-slate-800 border border-slate-600 focus:border-indigo-500 rounded-xl px-4 py-3 text-white font-mono placeholder:text-slate-500 focus:outline-none transition disabled:opacity-50"
                />
                <p className="text-xs text-yellow-500 mt-2 font-medium">
                  {t.apiHelp}
                </p>
              </div>

              <button
                onClick={handleSaveSettings}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-black py-4 rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2"
              >
                <Save size={20} /> {t.save}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FLOATING TEXT OVERLAY */}
      <div className="fixed inset-0 pointer-events-none z-[100] flex items-center justify-center">
        {floatingTexts.map((t) => (
          <div
            key={t.id}
            className={`absolute animate-float font-black uppercase tracking-widest drop-shadow-[0_0_20px_rgba(0,0,0,1)] 
            ${
              t.type === "success"
                ? "text-green-400 text-5xl"
                : t.type === "fail"
                ? "text-red-500 text-6xl"
                : t.type === "combo"
                ? "text-orange-500 text-6xl"
                : "text-yellow-400 text-7xl holo-card bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 via-white to-yellow-300"
            }`}
          >
            {t.text}
          </div>
        ))}
      </div>

      {/* --- HUD HEADER --- */}
      <header className="bg-slate-900/60 backdrop-blur-xl border-b border-white/5 p-3 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3 w-1/2">
            <div
              className={`relative w-14 h-14 rounded-xl bg-slate-800 border-2 flex items-center justify-center shrink-0 shadow-lg ${
                isFireCombo
                  ? "border-orange-500 combo-fire"
                  : "border-indigo-500 shadow-indigo-500/20"
              }`}
            >
              <RankIcon
                size={28}
                className={`${getCurrentRank().color} ${
                  isFireCombo ? "animate-bounce" : ""
                }`}
              />
              <div className="absolute -bottom-2 -right-2 bg-indigo-600 border border-indigo-400 text-[10px] font-black px-1.5 py-0.5 rounded text-white shadow-md">
                Lv.{level}
              </div>
            </div>

            <div className="flex-1">
              <div className="flex justify-between items-end mb-1">
                <h1 className="text-sm font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 uppercase tracking-widest leading-none">
                  {getCurrentRank().name}
                </h1>
                <span className="text-[10px] text-slate-500 font-bold">
                  {points} / {level * 1000}
                </span>
              </div>
              <div className="h-2.5 w-full bg-slate-800 rounded-full overflow-hidden border border-white/5 relative">
                <div className="absolute inset-0 bg-indigo-500/20"></div>
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 progress-bar-fill relative"
                  style={{ width: `${getExpProgress()}%` }}
                >
                  <div className="absolute top-0 right-0 bottom-0 w-4 bg-white/30 blur-[2px] animate-[shimmer_2s_infinite]"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex flex-col items-end">
              <div
                className={`text-2xl font-black italic leading-none ${
                  isFireCombo
                    ? "text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500 drop-shadow-[0_0_10px_rgba(249,115,22,0.8)]"
                    : "text-slate-400"
                }`}
              >
                {combo > 0 ? `x${getComboMultiplier().toFixed(1)}` : "---"}
              </div>
              <span className="text-[9px] uppercase text-slate-500 font-black tracking-widest">
                COMBO
              </span>
            </div>

            <div className="h-6 w-[1px] bg-slate-700/50 mx-1"></div>

            <button
              onClick={() => setIsSettingsOpen(true)}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition relative"
            >
              <Settings size={20} />
              {!HARDCODED_API_KEY && !savedApiKey && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-ping"></span>
              )}
            </button>

            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1 bg-slate-800/80 hover:bg-slate-700 border border-white/10 px-2 py-1.5 rounded-lg transition-colors"
              >
                <Globe size={16} className="text-slate-400" />
                <span className="text-xs font-bold uppercase text-slate-300">
                  {lang}
                </span>
                <ChevronDown size={12} className="text-slate-500" />
              </button>
              {langOpen && (
                <div className="absolute right-0 mt-2 w-32 bg-slate-800/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl overflow-hidden py-1 z-50">
                  {Object.keys(i18n).map((l) => (
                    <button
                      key={l}
                      onClick={() => {
                        setLang(l);
                        setLangOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-sm font-bold text-slate-300 hover:bg-indigo-500 hover:text-white transition-colors"
                    >
                      {i18n[l].langName}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4 pt-6 space-y-6">
        {/* --- CRITICAL TIMERS --- */}
        {activeTask && (
          <section className="bg-slate-900/80 backdrop-blur-md rounded-3xl p-8 border-2 border-indigo-500 shadow-[0_0_50px_rgba(99,102,241,0.2)] text-center relative overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/30 via-slate-900/0 to-slate-900/0 animate-pulse"></div>

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-indigo-500/20 text-indigo-300 border border-indigo-500/50 px-5 py-2 rounded-full font-black text-sm mb-6 uppercase tracking-widest">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-400 animate-ping"></span>{" "}
                FOCUS MODE
              </div>
              <h3 className="text-3xl md:text-4xl font-black text-white mb-2 leading-tight drop-shadow-md">
                {activeTask.name}
              </h3>
              <p className="text-slate-400 font-medium mb-8 max-w-lg mx-auto">
                {activeTask.description}
              </p>

              <div className="text-[6rem] md:text-[8rem] font-mono font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-indigo-400 my-4 drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)] leading-none tracking-tighter">
                {formatTime(taskTimerRemaining)}
              </div>

              <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
                <button
                  onClick={handleTaskGiveUp}
                  className="bg-slate-950/50 text-red-500 border border-red-900/50 px-8 py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-red-950/50 hover:border-red-500 transition-all group"
                >
                  <Skull
                    size={24}
                    className="group-hover:scale-125 transition-transform"
                  />{" "}
                  {t.giveUp} (-Pts)
                </button>
                <button
                  onClick={handleTaskComplete}
                  className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-8 py-4 rounded-2xl font-black text-xl shadow-[0_0_30px_rgba(16,185,129,0.4)] hover:shadow-[0_0_40px_rgba(16,185,129,0.6)] hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <CheckCircle2 size={28} /> {t.completeEarly}
                </button>
              </div>
            </div>
          </section>
        )}

        {activeReward && (
          <section className="bg-slate-900/80 backdrop-blur-md rounded-3xl p-8 border-2 border-fuchsia-500 shadow-[0_0_50px_rgba(217,70,239,0.2)] text-center relative overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-fuchsia-900/30 via-slate-900/0 to-slate-900/0 animate-pulse"></div>
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/50 px-5 py-2 rounded-full font-black text-sm mb-6 uppercase tracking-widest">
                <Coffee size={16} /> THƯ GIÃN
              </div>
              <h3 className="text-3xl md:text-4xl font-black text-white mb-2 leading-tight drop-shadow-md">
                {activeReward.item}
              </h3>
              <div className="text-[6rem] md:text-[8rem] font-mono font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-fuchsia-400 my-4 drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)] leading-none tracking-tighter">
                {formatTime(rewardTimerRemaining)}
              </div>
              <button
                onClick={handleRewardComplete}
                className="mt-8 bg-slate-800 text-slate-300 border border-slate-600 px-10 py-4 rounded-2xl font-black flex items-center justify-center gap-2 mx-auto hover:bg-slate-700 transition"
              >
                <Square size={20} /> KẾT THÚC XẢ HƠI
              </button>
            </div>
          </section>
        )}

        {/* --- MAIN TABS CONTENT --- */}
        {!activeTask && !activeReward && (
          <>
            {/* APP NAVIGATION */}
            <div className="flex bg-slate-900/90 backdrop-blur-xl rounded-2xl p-1.5 border border-white/5 shadow-2xl sticky top-20 z-30 mb-8">
              <button
                onClick={() => setActiveTab("tasks")}
                className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-black tracking-wide transition-all ${
                  activeTab === "tasks"
                    ? "text-white bg-indigo-600 shadow-lg scale-[1.02]"
                    : "text-slate-500 hover:text-slate-300 hover:bg-white/5"
                }`}
              >
                <ListTodo size={20} />{" "}
                <span className="hidden sm:inline">{t.tasks}</span>
                {tasks.length > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] text-white absolute sm:static sm:ml-1 right-2 top-2">
                    {tasks.length}
                  </span>
                )}
              </button>
              <button
                onClick={() => setActiveTab("rewards")}
                className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-black tracking-wide transition-all ${
                  activeTab === "rewards"
                    ? "text-white bg-emerald-600 shadow-lg scale-[1.02]"
                    : "text-slate-500 hover:text-slate-300 hover:bg-white/5"
                }`}
              >
                <Gift size={20} />{" "}
                <span className="hidden sm:inline">{t.rewards}</span>
              </button>
              <button
                onClick={() => setActiveTab("ai")}
                className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-black tracking-wide transition-all ${
                  activeTab === "ai"
                    ? "text-white bg-purple-600 shadow-lg scale-[1.02]"
                    : "text-slate-500 hover:text-slate-300 hover:bg-white/5"
                }`}
              >
                <Bot size={20} />{" "}
                <span className="hidden sm:inline">{t.ai}</span>
              </button>
            </div>

            {/* TAB 1: TASKS FEED */}
            {activeTab === "tasks" && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => drawRandomTask(false)}
                    disabled={isLoadingAi}
                    className="relative overflow-hidden bg-slate-900 border border-indigo-500/30 hover:border-indigo-500 p-5 rounded-[2rem] flex flex-col items-center justify-center gap-3 transition-all active:scale-95 group shadow-lg hover:shadow-[0_0_30px_rgba(99,102,241,0.2)]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent"></div>
                    <div className="bg-indigo-500 p-4 rounded-2xl text-white shadow-[0_10px_20px_rgba(99,102,241,0.4)] group-hover:-rotate-12 group-hover:scale-110 transition-all z-10">
                      <Dices size={32} />
                    </div>
                    <span className="font-black text-indigo-100 text-lg relative z-10">
                      {t.drawNormal}
                    </span>
                  </button>

                  <button
                    onClick={() => drawRandomTask(true)}
                    disabled={isLoadingAi}
                    className="relative overflow-hidden bg-slate-900 border border-red-500/30 hover:border-red-500 p-5 rounded-[2rem] flex flex-col items-center justify-center gap-3 transition-all active:scale-95 group shadow-lg hover:shadow-[0_0_30px_rgba(239,68,68,0.2)]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-bl from-red-600/10 to-orange-500/10"></div>
                    <div className="bg-gradient-to-br from-red-500 to-orange-600 p-4 rounded-2xl text-white shadow-[0_10px_20px_rgba(239,68,68,0.4)] group-hover:scale-110 transition-all z-10">
                      <Flame size={32} />
                    </div>
                    <span className="font-black text-red-100 text-lg relative z-10">
                      {t.drawExtreme}
                    </span>
                  </button>
                </div>

                <div className="space-y-4">
                  {tasks.map((task) => (
                    <div
                      key={task.id}
                      className="bg-slate-900 rounded-[2rem] border border-white/5 p-6 relative overflow-hidden group hover:-translate-y-1 hover:shadow-2xl transition-all"
                    >
                      <div
                        className={`absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-20 ${
                          task.difficulty === 5
                            ? "bg-red-500"
                            : task.difficulty === 4
                            ? "bg-orange-500"
                            : "bg-indigo-500"
                        }`}
                      ></div>

                      <div className="flex justify-between items-start mb-3 relative z-10">
                        <h3 className="font-black text-2xl text-white pr-4 leading-tight">
                          {task.name}
                        </h3>
                        <div className="flex bg-black/30 px-2 py-1 rounded-full border border-white/5">
                          {[...Array(task.difficulty)].map((_, i) => (
                            <Star
                              key={i}
                              size={14}
                              className={`${
                                task.difficulty === 5
                                  ? "text-red-500 fill-red-500"
                                  : "text-yellow-500 fill-yellow-500"
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      <p className="text-slate-400 font-medium mb-6 relative z-10">
                        {task.description}
                      </p>

                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
                        <div className="flex flex-wrap gap-2">
                          <span className="flex items-center gap-1.5 text-slate-300 bg-white/5 px-4 py-2 rounded-xl text-sm font-black tracking-wide border border-white/5">
                            <Clock size={16} className="text-cyan-400" />{" "}
                            {task.duration}m
                          </span>
                          <span className="flex items-center gap-1.5 text-yellow-400 bg-yellow-900/20 border border-yellow-700/50 px-4 py-2 rounded-xl text-sm font-black tracking-wide">
                            +{calculatePoints(task.duration, task.difficulty)}{" "}
                            <Coins size={16} />
                          </span>
                        </div>
                        <button
                          onClick={() => startTask(task)}
                          className="w-full sm:w-auto bg-white text-slate-950 px-8 py-3 rounded-xl font-black flex items-center justify-center gap-2 hover:bg-indigo-500 hover:text-white transition-colors shadow-[0_5px_15px_rgba(255,255,255,0.1)] active:scale-95"
                        >
                          {t.start} <ArrowUp size={20} />
                        </button>
                      </div>
                    </div>
                  ))}

                  {tasks.length === 0 && !isLoadingAi && (
                    <div className="text-center py-20 bg-slate-900/50 rounded-[2rem] border border-white/5 border-dashed">
                      <div className="bg-slate-800 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle2 size={40} className="text-slate-600" />
                      </div>
                      <h3 className="text-2xl font-black text-slate-300 mb-2">
                        {t.emptyTasks}
                      </h3>
                      <p className="text-slate-500 font-medium">{t.drawTip}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: REWARDS (LOOTBOX) */}
            {activeTab === "rewards" && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="bg-slate-900 rounded-[2.5rem] p-1.5 border border-white/10 shadow-2xl relative">
                  <div className="bg-slate-950 rounded-[2.2rem] p-8 flex flex-col items-center justify-center min-h-[400px] relative overflow-hidden">
                    <div
                      className={`absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] opacity-30 transition-colors duration-1000 ${
                        gachaState === "charging"
                          ? "from-yellow-500 via-slate-950"
                          : gachaState === "spinning"
                          ? "from-indigo-500 via-slate-950"
                          : gachaState === "revealed" &&
                            gachaResult?.tier === "MYTHIC"
                          ? "from-red-600 via-slate-950"
                          : "from-emerald-600 via-slate-950"
                      } to-transparent`}
                    ></div>

                    {gachaState === "idle" && (
                      <div className="text-center z-10 animate-in zoom-in">
                        <Gift
                          size={100}
                          className="mx-auto text-emerald-500 mb-6 drop-shadow-[0_0_30px_rgba(16,185,129,0.5)]"
                        />
                        <h2 className="text-4xl font-black text-white mb-3 tracking-tight">
                          {t.gachaTitle}
                        </h2>
                        <p className="text-slate-400 font-medium max-w-sm mx-auto">
                          {t.gachaSub}
                        </p>
                      </div>
                    )}

                    {gachaState === "charging" && (
                      <div className="text-center z-10">
                        <div className="w-24 h-24 mx-auto mb-6 rounded-full border-4 border-yellow-500 border-t-transparent animate-spin"></div>
                        <h2 className="text-2xl font-black text-yellow-500 tracking-widest uppercase animate-pulse">
                          CHARGING...
                        </h2>
                      </div>
                    )}

                    {gachaState === "spinning" && (
                      <div className="text-center z-10 w-full">
                        <div className="h-32 bg-black/50 backdrop-blur-md rounded-2xl border border-white/10 flex items-center justify-center overflow-hidden relative">
                          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-transparent to-slate-950 z-10"></div>
                          <Activity
                            size={64}
                            className="text-indigo-400 animate-bounce"
                          />
                        </div>
                        <p className="text-indigo-400 font-black tracking-widest uppercase mt-6 animate-pulse">
                          {t.rolling}
                        </p>
                      </div>
                    )}

                    {gachaState === "revealed" && gachaResult && (
                      <div
                        className={`w-full max-w-md mx-auto text-center animate-in zoom-in-75 duration-500 p-8 rounded-3xl border-2 relative overflow-hidden shadow-2xl ${gachaResult.info.bg} ${gachaResult.info.border}`}
                      >
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 translate-x-[-100%] animate-[shimmer_2.5s_infinite]"></div>

                        <span
                          className={`inline-block px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase mb-6 bg-black/60 shadow-inner ${gachaResult.info.color}`}
                        >
                          {gachaResult.info.name}
                        </span>
                        <h3
                          className={`text-3xl md:text-4xl font-black mb-6 leading-tight drop-shadow-lg ${
                            gachaResult.tier === "MYTHIC" ||
                            gachaResult.tier === "LEGENDARY"
                              ? "text-white"
                              : "text-slate-100"
                          }`}
                        >
                          {gachaResult.item}
                        </h3>
                        <div className="inline-flex items-center gap-2 bg-black/50 px-6 py-3 rounded-2xl text-cyan-400 font-black text-xl border border-cyan-500/30 backdrop-blur-md">
                          <Clock size={24} /> {gachaResult.duration} PHÚT
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="p-4 bg-slate-900 rounded-b-[2.2rem] flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-white/5 mt-2">
                    <div className="text-yellow-400 font-black text-2xl flex items-center gap-2 bg-yellow-900/20 px-6 py-3 rounded-xl border border-yellow-700/50">
                      250 <Coins size={24} />
                    </div>
                    <button
                      onClick={handleRewardGacha}
                      disabled={
                        gachaState === "charging" || gachaState === "spinning"
                      }
                      className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-10 py-4 rounded-xl font-black text-xl uppercase tracking-widest shadow-[0_0_20px_rgba(16,185,129,0.3)] active:scale-95 disabled:opacity-50 disabled:grayscale transition-all hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]"
                    >
                      {t.rollBtn}
                    </button>
                  </div>
                </div>

                {inventory.length > 0 && (
                  <div>
                    <h3 className="text-xl font-black text-white mb-4 flex items-center gap-2 uppercase tracking-wide px-2">
                      <Trophy className="text-yellow-400" /> {t.inventory}
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {inventory.map((item) => (
                        <div
                          key={item.id}
                          onClick={() => {
                            setActiveReward(item);
                            setInventory((prev) =>
                              prev.filter((r) => r.id !== item.id)
                            );
                            setGachaState("idle");
                          }}
                          className={`cursor-pointer p-5 rounded-[1.5rem] border-2 flex flex-col h-40 relative overflow-hidden group hover:-translate-y-2 hover:shadow-2xl transition-all ${item.info.bg} ${item.info.border}`}
                        >
                          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-0"></div>
                          <div className="relative z-10 flex flex-col h-full">
                            <span
                              className={`text-[10px] font-black uppercase tracking-widest mb-2 ${item.info.color}`}
                            >
                              {item.info.name}
                            </span>
                            <h4 className="font-black text-white text-lg leading-tight line-clamp-2">
                              {item.item}
                            </h4>
                            <span className="mt-auto inline-flex items-center gap-1.5 w-fit text-cyan-400 font-black bg-black/50 px-3 py-1.5 rounded-lg text-sm border border-white/10">
                              <Clock size={14} /> {item.duration}p
                            </span>
                          </div>
                          <div className="absolute inset-0 bg-emerald-500/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20 backdrop-blur-sm">
                            <span className="text-white font-black flex items-center gap-2 text-lg">
                              <Play fill="currentColor" /> {t.useCard}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: AI HUB */}
            {activeTab === "ai" && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="bg-slate-900 p-8 rounded-[2.5rem] border border-white/5 shadow-xl relative overflow-hidden">
                  <div className="absolute -top-32 -right-32 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl"></div>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 relative z-10">
                    <div className="flex items-center gap-4">
                      <div className="bg-gradient-to-br from-purple-500 to-indigo-600 p-4 rounded-2xl shadow-[0_0_30px_rgba(147,51,234,0.4)]">
                        <Bot size={36} className="text-white" />
                      </div>
                      <div>
                        <h2 className="text-3xl font-black text-white tracking-tight">
                          {t.aiHubTitle}
                        </h2>
                        <p className="text-slate-400 font-medium">
                          Gemini 1.5 Flash Engine
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={analyzeProgress}
                      disabled={isLoadingAi}
                      className="w-full sm:w-auto bg-indigo-500/20 text-indigo-300 border border-indigo-500/50 px-6 py-3 rounded-xl font-bold hover:bg-indigo-600 hover:text-white transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2"
                    >
                      <TrendingUp size={20} /> {t.analyzeProgress}
                    </button>
                  </div>

                  <div className="bg-slate-950/80 p-6 rounded-2xl font-mono text-sm text-green-400 mb-8 min-h-[120px] max-h-[400px] overflow-y-auto border border-white/5 shadow-inner relative z-10 leading-relaxed whitespace-pre-wrap">
                    <span className="text-purple-400 mr-2">{">"}</span>
                    {aiMessage ||
                      "Hệ thống AI đã kết nối. Code đã được tối ưu để chạy mượt mà trên CodeSandbox."}
                    {isLoadingAi && (
                      <span className="animate-pulse inline-block ml-1 w-2 h-4 bg-green-400"></span>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 relative z-10">
                    <div className="flex-1">
                      <label className="text-xs font-black uppercase text-slate-500 tracking-widest block mb-2">
                        {t.timePrompt}
                      </label>
                      <div className="relative">
                        <input
                          type="number"
                          min="0.5"
                          max="16"
                          step="0.5"
                          value={freeTime}
                          onChange={(e) => setFreeTime(e.target.value)}
                          className="bg-slate-800 border-2 border-slate-700 hover:border-purple-500 focus:border-purple-500 rounded-xl pl-6 pr-12 py-4 w-full focus:outline-none text-white font-black text-xl transition-colors"
                        />
                        <span className="absolute right-6 top-5 text-slate-500 font-black">
                          H
                        </span>
                      </div>
                    </div>
                    <div className="flex items-end">
                      <button
                        onClick={handleGenerateSchedule}
                        disabled={isLoadingAi}
                        className="w-full sm:w-auto bg-white text-slate-900 px-8 py-4 rounded-xl font-black hover:bg-purple-500 hover:text-white transition-all shadow-lg active:scale-95 flex items-center justify-center"
                      >
                        {t.generate}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
