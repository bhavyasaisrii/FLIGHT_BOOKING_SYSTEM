export type Language = "EN" | "HI" | "TA" | "BN"

interface ChatMessage {
  role: "user" | "assistant" | "system"
  message: string
  language: Language
}

const translations = {
  EN: {
    greeting: "Hello! I am your AI Travel Assistant. How can I help you today?",
    searchHelp:
      "I can help you search for flights, suggest cheaper alternatives, eco-friendly options, and answer travel questions.",
    cheaperDate: "I found cheaper flights if you travel on {date}. You can save ₹{amount}!",
    alternativeRoute:
      "Consider flying via {city}. You can save ₹{amount}, though it adds {time} minutes to your journey.",
    ecoFriendly: "For a greener option, consider {airline} which has {percent}% lower emissions.",
    notFound: "I could not find specific information. Can you provide more details?",
  },
  HI: {
    greeting: "नमस्ते! मैं आपका AI यात्रा सहायक हूं। आज मैं आपकी कैसे मदद कर सकता हूं?",
    searchHelp: "मैं आपको उड़ानें खोजने, सस्ते विकल्प सुझाने, पर्यावरण के अनुकूल विकल्प और यात्रा प्रश्नों के उत्तर देने में मदद कर सकता हूं।",
    cheaperDate: "अगर आप {date} को यात्रा करते हैं तो मुझे सस्ती उड़ानें मिलीं। आप ₹{amount} बचा सकते हैं!",
    alternativeRoute:
      "{city} के माध्यम से उड़ान पर विचार करें। आप ₹{amount} बचा सकते हैं, हालांकि यह आपकी यात्रा में {time} मिनट जोड़ता है।",
    ecoFriendly: "हरित विकल्प के लिए, {airline} पर विचार करें जिसमें {percent}% कम उत्सर्जन है।",
    notFound: "मुझे विशिष्ट जानकारी नहीं मिली। क्या आप अधिक विवरण प्रदान कर सकते हैं?",
  },
  TA: {
    greeting: "வணக்கம்! நான் உங்கள் AI பயண உதவியாளர். இன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?",
    searchHelp:
      "நான் உங்களுக்கு விமானங்களைத் தேட, மலிவான மாற்றுகளை பரிந்துரைக்க, சுற்றுச்சூழல் நட்பு விருப்பங்கள் மற்றும் பயண கேள்விகளுக்கு பதிலளிக்க உதவ முடியும்.",
    cheaperDate: "நீங்கள் {date} அன்று பயணம் செய்தால் மலிவான விமானங்களைக் கண்டேன். நீங்கள் ₹{amount} சேமிக்கலாம்!",
    alternativeRoute:
      "{city} வழியாக பறக்க கருதுங்கள். நீங்கள் ₹{amount} சேமிக்கலாம், இருப்பினும் இது உங்கள் பயணத்திற்கு {time} நிமிடங்களைச் சேர்க்கிறது.",
    ecoFriendly: "பசுமையான விருப்பத்திற்கு, {airline} ஐ கருத்தில் கொள்ளுங்கள், இதில் {percent}% குறைந்த உமிழ்வுகள் உள்ளன.",
    notFound: "குறிப்பிட்ட தகவல் கிடைக்கவில்லை. மேலும் விவரங்களை வழங்க முடியுமா?",
  },
  BN: {
    greeting: "হ্যালো! আমি আপনার AI ভ্রমণ সহায়ক। আজ আমি আপনাকে কীভাবে সাহায্য করতে পারি?",
    searchHelp: "আমি আপনাকে ফ্লাইট খুঁজতে, সস্তা বিকল্প সুझাতে, পরিবেশ বান্ধব বিকল্প এবং ভ্রমণ প্রশ্নের উত্তর দিতে সাহায্য করতে পারি।",
    cheaperDate: "আপনি যদি {date} তারিখে ভ্রমণ করেন তবে আমি সস্তা ফ্লাইট খুঁজে পেয়েছি। আপনি ₹{amount} সাশ্রয় করতে পারেন!",
    alternativeRoute:
      "{city} এর মাধ্যমে উড়ে যাওয়ার কথা বিবেচনা করুন। আপনি ₹{amount} সাশ্রয় করতে পারেন, যদিও এটি আপনার যাত্রায় {time} মিনিট যোগ করে।",
    ecoFriendly: "একটি সবুজ বিকল্পের জন্য, {airline} বিবেচনা করুন যেখানে {percent}% কম নির্গমন রয়েছে।",
    notFound: "আমি নির্দিষ্ট তথ্য খুঁজে পাইনি। আপনি কি আরও বিস্তারিত প্রদান করতে পারেন?",
  },
}

export const generateAIResponse = async (
  userMessage: string,
  language: Language = "EN",
  context?: any,
): Promise<string> => {
  const lowerMessage = userMessage.toLowerCase()
  const t = translations[language]

  if (
    lowerMessage.includes("hello") ||
    lowerMessage.includes("hi") ||
    lowerMessage.includes("नमस्ते") ||
    lowerMessage.includes("வணக்கம்") ||
    lowerMessage.includes("হ্যালো")
  ) {
    return t.greeting
  }

  if (
    lowerMessage.includes("help") ||
    lowerMessage.includes("मदद") ||
    lowerMessage.includes("உதவி") ||
    lowerMessage.includes("সাহায্য")
  ) {
    return t.searchHelp
  }

  if (
    lowerMessage.includes("cheap") ||
    lowerMessage.includes("save") ||
    lowerMessage.includes("सस्ता") ||
    lowerMessage.includes("மலிவான") ||
    lowerMessage.includes("সস্তা")
  ) {
    if (context?.alternativeDates && context.alternativeDates.length > 0) {
      const cheapest = context.alternativeDates
        .filter((d: any) => d.savings > 0)
        .sort((a: any, b: any) => b.savings - a.savings)[0]

      if (cheapest) {
        return t.cheaperDate
          .replace("{date}", new Date(cheapest.date).toLocaleDateString())
          .replace("{amount}", cheapest.savings.toString())
      }
    }

    if (context?.alternativeRoutes && context.alternativeRoutes.length > 0) {
      const route = context.alternativeRoutes[0]
      return t.alternativeRoute
        .replace("{city}", route.city)
        .replace("{amount}", route.savings.toString())
        .replace("{time}", route.extraTime.toString())
    }
  }

  if (
    lowerMessage.includes("eco") ||
    lowerMessage.includes("green") ||
    lowerMessage.includes("environment") ||
    lowerMessage.includes("पर्यावरण") ||
    lowerMessage.includes("சுற்றுச்சூழல்") ||
    lowerMessage.includes("পরিবেশ")
  ) {
    if (context?.flights && context.flights.length > 0) {
      const ecoFlight = context.flights.sort((a: any, b: any) => a.carbon_emissions - b.carbon_emissions)[0]
      const avgEmissions =
        context.flights.reduce((sum: number, f: any) => sum + f.carbon_emissions, 0) / context.flights.length
      const percentLower = Math.round(((avgEmissions - ecoFlight.carbon_emissions) / avgEmissions) * 100)

      return t.ecoFriendly.replace("{airline}", ecoFlight.airline).replace("{percent}", percentLower.toString())
    }
  }

  if (
    lowerMessage.includes("book") ||
    lowerMessage.includes("बुक") ||
    lowerMessage.includes("முன்பதிவு") ||
    lowerMessage.includes("বুক")
  ) {
    return language === "EN"
      ? 'To book a flight, select your preferred option from the search results and click "Book Now". I will guide you through the process!'
      : language === "HI"
        ? 'फ्लाइट बुक करने के लिए, खोज परिणामों से अपना पसंदीदा विकल्प चुनें और "अभी बुक करें" पर क्लिक करें। मैं आपका मार्गदर्शन करूंगा!'
        : language === "TA"
          ? 'விமானத்தை முன்பதிவு செய்ய, தேடல் முடிவுகளிலிருந்து உங்களுக்கு விருப்பமான விருப்பத்தைத் தேர்ந்தெடுத்து "இப்போது முன்பதிவு செய்யுங்கள்" என்பதைக் கிளிக் செய்யவும். நான் உங்களுக்கு வழிகாட்டுவேன்!'
          : 'ফ্লাইট বুক করতে, অনুসন্ধান ফলাফল থেকে আপনার পছন্দের বিকল্পটি নির্বাচন করুন এবং "এখন বুক করুন" ক্লিক করুন। আমি আপনাকে প্রক্রিয়ার মাধ্যমে গাইড করব!'
  }

  return t.notFound
}

export const saveChatMessage = async (
  sessionId: string,
  message: string,
  role: "user" | "assistant",
  language: Language = "EN",
  context?: any,
) => {
  const chatHistory = JSON.parse(localStorage.getItem("chatHistory") || "[]")
  chatHistory.push({
    sessionId,
    message,
    role,
    language,
    context: context || null,
    timestamp: new Date().toISOString(),
  })
  localStorage.setItem("chatHistory", JSON.stringify(chatHistory))
}

export const getChatHistory = async (sessionId: string) => {
  const chatHistory = JSON.parse(localStorage.getItem("chatHistory") || "[]")
  return chatHistory.filter((msg: any) => msg.sessionId === sessionId)
}
