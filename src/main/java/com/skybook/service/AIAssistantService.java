package com.skybook.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.*;

/**
 * AI Assistant Service - Converted from TypeScript aiAssistantService.ts
 */
@Service
@RequiredArgsConstructor
public class AIAssistantService {

    public enum Language {
        EN, HI, TA, BN
    }

    private static final Map<Language, Map<String, String>> TRANSLATIONS = new EnumMap<>(Language.class);

    static {
        // English translations
        Map<String, String> en = new HashMap<>();
        en.put("greeting", "Hello! I'm Pokuri, your personal travel assistant. How can I help you plan your journey today?");
        en.put("searchHelp", "I'm Pokuri, and I can help you search for flights, suggest cheaper alternatives, eco-friendly options, and answer all your travel questions.");
        en.put("cheaperDate", "I found cheaper flights if you travel on {date}. You can save ₹{amount}!");
        en.put("alternativeRoute", "Consider flying via {city}. You can save ₹{amount}, though it adds {time} minutes to your journey.");
        en.put("ecoFriendly", "For a greener option, consider {airline} which has {percent}% lower emissions.");
        en.put("notFound", "I could not find specific information. Can you provide more details?");
        TRANSLATIONS.put(Language.EN, en);

        // Hindi translations
        Map<String, String> hi = new HashMap<>();
        hi.put("greeting", "नमस्ते! मैं पोकुरी हूं, आपकी व्यक्तिगत यात्रा सहायक। आज मैं आपकी यात्रा की योजना में कैसे मदद कर सकती हूं?");
        hi.put("searchHelp", "मैं पोकुरी हूं, और मैं आपको उड़ानें खोजने, सस्ते विकल्प सुझाने, पर्यावरण के अनुकूल विकल्प और यात्रा प्रश्नों के उत्तर देने में मदद कर सकती हूं।");
        hi.put("cheaperDate", "अगर आप {date} को यात्रा करते हैं तो मुझे सस्ती उड़ानें मिलीं। आप ₹{amount} बचा सकते हैं!");
        hi.put("alternativeRoute", "{city} के माध्यम से उड़ान पर विचार करें। आप ₹{amount} बचा सकते हैं, हालांकि यह आपकी यात्रा में {time} मिनट जोड़ता है।");
        hi.put("ecoFriendly", "हरित विकल्प के लिए, {airline} पर विचार करें जिसमें {percent}% कम उत्सर्जन है।");
        hi.put("notFound", "मुझे विशिष्ट जानकारी नहीं मिली। क्या आप अधिक विवरण प्रदान कर सकते हैं?");
        TRANSLATIONS.put(Language.HI, hi);

        // Tamil translations
        Map<String, String> ta = new HashMap<>();
        ta.put("greeting", "வணக்கம்! நான் உங்கள் AI பயண உதவியாளர். இன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?");
        ta.put("searchHelp", "நான் உங்களுக்கு விமானங்களைத் தேட, மலிவான மாற்றுகளை பரிந்துரைக்க, சுற்றுச்சூழல் நட்பு விருப்பங்கள் மற்றும் பயண கேள்விகளுக்கு பதிலளிக்க உதவ முடியும்.");
        ta.put("cheaperDate", "நீங்கள் {date} அன்று பயணம் செய்தால் மலிவான விமானங்களைக் கண்டேன். நீங்கள் ₹{amount} சேமிக்கலாம்!");
        ta.put("alternativeRoute", "{city} வழியாக பறக்க கருதுங்கள். நீங்கள் ₹{amount} சேமிக்கலாம், இருப்பினும் இது உங்கள் பயணத்திற்கு {time} நிமிடங்களைச் சேர்க்கிறது.");
        ta.put("ecoFriendly", "பசுமையான விருப்பத்திற்கு, {airline} ஐ கருத்தில் கொள்ளுங்கள், இதில் {percent}% குறைந்த உமிழ்வுகள் உள்ளன.");
        ta.put("notFound", "குறிப்பிட்ட தகவல் கிடைக்கவில்லை. மேலும் விவரங்களை வழங்க முடியுமா?");
        TRANSLATIONS.put(Language.TA, ta);

        // Bengali translations
        Map<String, String> bn = new HashMap<>();
        bn.put("greeting", "হ্যালো! আমি আপনার AI ভ্রমণ সহায়ক। আজ আমি আপনাকে কীভাবে সাহায্য করতে পারি?");
        bn.put("searchHelp", "আমি আপনাকে ফ্লাইট খুঁজতে, সস্তা বিকল্প সুझাতে, পরিবেশ বান্ধব বিকল্প এবং ভ্রমণ প্রশ্নের উত্তর দিতে সাহায্য করতে পারি।");
        bn.put("cheaperDate", "আপনি যদি {date} তারিখে ভ্রমণ করেন তবে আমি সস্তা ফ্লাইট খুঁজে পেয়েছি। আপনি ₹{amount} সাশ্রয় করতে পারেন!");
        bn.put("alternativeRoute", "{city} এর মাধ্যমে উড়ে যাওয়ার কথা বিবেচনা করুন। আপনি ₹{amount} সাশ্রয় করতে পারেন, যদিও এটি আপনার যাত্রায় {time} মিনিট যোগ করে।");
        bn.put("ecoFriendly", "একটি সবুজ বিকল্পের জন্য, {airline} বিবেচনা করুন যেখানে {percent}% কম নির্গমন রয়েছে।");
        bn.put("notFound", "আমি নির্দিষ্ট তথ্য খুঁজে পাইনি। আপনি কি আরও বিস্তারিত প্রদান করতে পারেন?");
        TRANSLATIONS.put(Language.BN, bn);
    }

    /**
     * Generate AI response based on user message
     */
    public String generateAIResponse(String userMessage, Language language, Map<String, Object> context) {
        if (language == null) {
            language = Language.EN;
        }

        String lowerMessage = userMessage.toLowerCase();
        Map<String, String> t = TRANSLATIONS.get(language);

        // Greeting detection
        if (lowerMessage.contains("hello") || lowerMessage.contains("hi") || 
            lowerMessage.contains("hey") || lowerMessage.contains("नमस्ते") || 
            lowerMessage.contains("வணக்கம்") || lowerMessage.contains("হ্যালো")) {
            return t.get("greeting");
        }

        // Help request detection
        if (lowerMessage.contains("help") || lowerMessage.contains("मदद") || 
            lowerMessage.contains("உதவி") || lowerMessage.contains("সাহায্য") ||
            lowerMessage.contains("assist") || lowerMessage.contains("support")) {
            return t.get("searchHelp");
        }

        // Cheap/save/cheaper query detection - Enhanced pattern matching
        if (lowerMessage.contains("cheap") || lowerMessage.contains("save") || 
            lowerMessage.contains("cheaper") || lowerMessage.contains("budget") ||
            lowerMessage.contains("affordable") || lowerMessage.contains("discount") ||
            lowerMessage.contains("price") || lowerMessage.contains("cost") ||
            lowerMessage.contains("सस्ता") || lowerMessage.contains("மலிவான") || 
            lowerMessage.contains("সস্তা")) {
            
            // Provide helpful tips even without context
            return switch (language) {
                case HI -> "सस्ती उड़ानें खोजने के लिए:\n" +
                          "✈️ मंगलवार या बुधवार को बुकिंग करें - आमतौर पर सस्ता!\n" +
                          "📅 लचीली तारीखें - 3-4 दिन पहले या बाद में उड़ानें देखें\n" +
                          "🌙 सुबह जल्दी या देर रात की उड़ानें अक्सर सस्ती होती हैं\n" +
                          "🔍 पहले खोजें करें, फिर मैं आपको सबसे सस्ती उड़ानें ढूंढने में मदद करूंगा!";
                case TA -> "மலிவான விமானங்களைக் கண்டறிய:\n" +
                          "✈️ செவ்வாய் அல்லது புதன்கிழமை முன்பதிவு - பொதுவாக மலிவானது!\n" +
                          "📅 நெகிழ்வான தேதிகள் - 3-4 நாட்கள் முன்னதாக அல்லது பின்னதாக பாருங்கள்\n" +
                          "🌙 விடியற்காலை அல்லது இரவு விமானங்கள் மலிவானவை\n" +
                          "🔍 முதலில் தேடுங்கள், நான் மலிவான விமானங்களைக் கண்டுபிடிக்க உதவுவேன்!";
                case BN -> "সস্তা ফ্লাইট খুঁজতে:\n" +
                          "✈️ মঙ্গলবার বা বুধবার বুক করুন - সাধারণত সস্তা!\n" +
                          "📅 নমনীয় তারিখ - 3-4 দিন আগে বা পরে দেখুন\n" +
                          "🌙 ভোরবেলা বা গভীর রাতের ফ্লাইট সস্তা হয়\n" +
                          "🔍 প্রথমে অনুসন্ধান করুন, তারপর আমি সস্তা খুঁজতে সাহায্য করব!";
                default -> "To find cheaper flights:\n" +
                          "✈️ Book on Tuesday or Wednesday - usually cheaper!\n" +
                          "📅 Be flexible with dates - check 3-4 days before/after\n" +
                          "🌙 Early morning or late night flights are often cheaper\n" +
                          "🔄 Compare different airlines on our search page\n" +
                          "🔍 Search first, then I can help you find the best deals!";
            };
        }

        // Eco-friendly query detection - Enhanced
        if (lowerMessage.contains("eco") || lowerMessage.contains("green") || 
            lowerMessage.contains("environment") || lowerMessage.contains("carbon") ||
            lowerMessage.contains("emission") || lowerMessage.contains("sustainable") ||
            lowerMessage.contains("पर्यावरण") || lowerMessage.contains("சுற்றுச்சூழல்") || 
            lowerMessage.contains("পরিবেশ")) {
            
            return switch (language) {
                case HI -> "पर्यावरण के अनुकूल उड़ानें:\n" +
                          "🌿 IndiGo और Vistara में आमतौर पर कम उत्सर्जन होता है\n" +
                          "✈️ सीधी उड़ानें कनेक्टिंग उड़ानों की तुलना में 20% कम CO₂ उत्सर्जन करती हैं\n" +
                          "🌱 नए विमान (A320neo, B737 MAX) अधिक ईंधन कुशल हैं\n" +
                          "📊 खोज करते समय, मैं आपको प्रत्येक उड़ान के कार्बन उत्सर्जन दिखाऊंगा!";
                case TA -> "சூழல் நட்பு விமானங்கள்:\n" +
                          "🌿 IndiGo மற்றும் Vistara குறைந்த உமிழ்வுகளைக் கொண்டுள்ளன\n" +
                          "✈️ நேரடி விமானங்கள் இணைப்பு விமானங்களை விட 20% குறைவு\n" +
                          "🌱 புதிய விமானங்கள் (A320neo) எரிபொருள் திறனானவை\n" +
                          "📊 தேடும்போது, கார்பன் உமிழ்வுகளைக் காண்பிப்பேன்!";
                case BN -> "পরিবেশ বান্ধব ফ্লাইট:\n" +
                          "🌿 IndiGo এবং Vistara কম নির্গমন আছে\n" +
                          "✈️ সরাসরি ফ্লাইট 20% কম CO₂ নির্গত করে\n" +
                          "🌱 নতুন বিমান (A320neo) জ্বালানি দক্ষ\n" +
                          "📊 অনুসন্ধানে, আমি কার্বন নির্গমন দেখাব!";
                default -> "Eco-friendly flight options:\n" +
                          "🌿 IndiGo and Vistara typically have 15% lower emissions\n" +
                          "✈️ Direct flights emit 20% less CO₂ than connecting flights\n" +
                          "🌱 Newer aircraft (A320neo, B737 MAX) are more fuel-efficient\n" +
                          "📊 When you search, I'll show carbon emissions for each flight!\n" +
                          "💡 Choose flights with lower emission ratings to reduce your carbon footprint!";
            };
        }

        // Booking query detection - Enhanced
        if (lowerMessage.contains("book") || lowerMessage.contains("reserve") ||
            lowerMessage.contains("purchase") || lowerMessage.contains("buy") ||
            lowerMessage.contains("बुक") || lowerMessage.contains("முன்பதிவு") || 
            lowerMessage.contains("বুক")) {
            return switch (language) {
                case HI -> "उड़ान बुक करने के लिए:\n" +
                          "1️⃣ खोज पृष्ठ से अपनी उड़ान खोजें\n" +
                          "2️⃣ 'अभी बुक करें' पर क्लिक करें\n" +
                          "3️⃣ यात्री विवरण भरें\n" +
                          "4️⃣ भुगतान पूरा करें\n" +
                          "5️⃣ ई-टिकट प्राप्त करें!\n" +
                          "💡 क्या मैं आपको अभी खोजने में मदद करूं?";
                case TA -> "விமானத்தை முன்பதிவு செய்ய:\n" +
                          "1️⃣ தேடல் பக்கத்தில் விமானங்களைத் தேடுங்கள்\n" +
                          "2️⃣ 'இப்போது முன்பதிவு செய்யுங்கள்' கிளிக் செய்யவும்\n" +
                          "3️⃣ பயணி விவரங்களை நிரப்புங்கள்\n" +
                          "4️⃣ கட்டணத்தை முடிக்கவும்\n" +
                          "5️⃣ மின்-டிக்கெட் பெறுங்கள்!\n" +
                          "💡 தேட உதவட்டுமா?";
                case BN -> "ফ্লাইট বুক করতে:\n" +
                          "1️⃣ অনুসন্ধান পৃষ্ঠায় ফ্লাইট খুঁজুন\n" +
                          "2️⃣ 'এখন বুক করুন' ক্লিক করুন\n" +
                          "3️⃣ যাত্রীর বিবরণ পূরণ করুন\n" +
                          "4️⃣ পেমেন্ট সম্পূর্ণ করুন\n" +
                          "5️⃣ ই-টিকেট পান!\n" +
                          "💡 খুঁজতে সাহায্য করব?";
                default -> "To book a flight:\n" +
                          "1️⃣ Search for flights on the search page\n" +
                          "2️⃣ Click 'Book Now' on your preferred flight\n" +
                          "3️⃣ Fill in passenger details\n" +
                          "4️⃣ Complete payment (Card/UPI/Net Banking)\n" +
                          "5️⃣ Receive your e-ticket via email!\n" +
                          "💡 Tip: Have your ID ready for faster booking!";
            };
        }

        // Search-related queries
        if (lowerMessage.contains("search") || lowerMessage.contains("find") ||
            lowerMessage.contains("look") || lowerMessage.contains("खोज")) {
            return switch (language) {
                case HI -> "उड़ानें खोजने के लिए:\n" +
                          "📍 प्रस्थान और गंतव्य शहर चुनें\n" +
                          "📅 यात्रा तिथि चुनें\n" +
                          "👥 यात्रियों की संख्या\n" +
                          "💺 यात्रा वर्ग (Economy/Business)\n" +
                          "🔍 'उड़ानें खोजें' पर क्लिक करें!";
                case TA -> "விமானங்களைத் தேட:\n" +
                          "📍 புறப்படும் மற்றும் வரும் நகரங்களைத் தேர்ந்தெடுக்கவும்\n" +
                          "📅 பயண தேதியைத் தேர்வு செய்யவும்\n" +
                          "👥 பயணிகளின் எண்ணிக்கை\n" +
                          "💺 பயண வகுப்பு\n" +
                          "🔍 'தேடு' கிளிக் செய்யவும்!";
                case BN -> "ফ্লাইট খুঁজতে:\n" +
                          "📍 প্রস্থান এবং গন্তব্য শহর নির্বাচন করুন\n" +
                          "📅 ভ্রমণের তারিখ চয়ন করুন\n" +
                          "👥 যাত্রী সংখ্যা\n" +
                          "💺 ভ্রমণ শ্রেণী\n" +
                          "🔍 'খুঁজুন' ক্লিক করুন!";
                default -> "To search for flights:\n" +
                          "📍 Select departure and destination cities\n" +
                          "📅 Choose your travel date\n" +
                          "👥 Number of passengers (1-9)\n" +
                          "💺 Travel class (Economy/Business/First)\n" +
                          "🔍 Click 'Search Flights'!\n" +
                          "💡 We search across 12 major Indian airports!";
            };
        }

        // Payment queries
        if (lowerMessage.contains("pay") || lowerMessage.contains("payment") ||
            lowerMessage.contains("card") || lowerMessage.contains("upi")) {
            return switch (language) {
                case HI -> "भुगतान विकल्प:\n" +
                          "💳 क्रेडिट/डेबिट कार्ड\n" +
                          "📱 UPI (PhonePe, Google Pay, Paytm)\n" +
                          "🏦 नेट बैंकिंग\n" +
                          "🔒 सभी भुगतान सुरक्षित और एन्क्रिप्टेड हैं!";
                case TA -> "கட்டண விருப்பங்கள்:\n" +
                          "💳 கிரெடிட்/டெபிட் கார்டு\n" +
                          "📱 UPI\n" +
                          "🏦 நெட் பேங்கிங்\n" +
                          "🔒 பாதுகாப்பானது!";
                case BN -> "পেমেন্ট বিকল্প:\n" +
                          "💳 ক্রেডিট/ডেবিট কার্ড\n" +
                          "📱 UPI\n" +
                          "🏦 নেট ব্যাংকিং\n" +
                          "🔒 নিরাপদ!";
                default -> "Payment options available:\n" +
                          "💳 Credit/Debit Cards (Visa, Mastercard, RuPay)\n" +
                          "📱 UPI (PhonePe, Google Pay, Paytm)\n" +
                          "🏦 Net Banking (All major banks)\n" +
                          "🔒 All payments are secure and encrypted!\n" +
                          "📧 E-ticket sent instantly after payment!";
            };
        }

        // Default helpful response
        return switch (language) {
            case HI -> "मैं पोकुरी हूं, आपकी मदद के लिए यहां हूं! मैं मदद कर सकती हूं:\n" +
                      "✈️ उड़ानें खोजना\n" +
                      "💰 सस्ते विकल्प खोजना\n" +
                      "🌿 पर्यावरण के अनुकूल उड़ानें\n" +
                      "📖 बुकिंग प्रक्रिया\n" +
                      "❓ कोई भी प्रश्न पूछें!";
            case TA -> "நான் பொகுரி, உங்களுக்கு உதவ இங்கே இருக்கிறேன்!:\n" +
                      "✈️ விமானங்களைத் தேட\n" +
                      "💰 மலிவான விருப்பங்கள்\n" +
                      "🌿 சூழல் நட்பு விமானங்கள்\n" +
                      "📖 முன்பதிவு செயல்முறை\n" +
                      "❓ ஏதேனும் கேள்விகள் கேளுங்கள்!";
            case BN -> "আমি পোকুরি, সাহায্য করতে এখানে আছি!:\n" +
                      "✈️ ফ্লাইট খোঁজা\n" +
                      "💰 সস্তা বিকল্প\n" +
                      "🌿 পরিবেশ বান্ধব\n" +
                      "📖 বুকিং প্রক্রিয়া\n" +
                      "❓ যেকোনো প্রশ্ন করুন!";
            default -> "I'm Pokuri, here to help you! Ask me about:\n" +
                      "✈️ Searching for flights\n" +
                      "💰 Finding cheaper options\n" +
                      "🌿 Eco-friendly flights\n" +
                      "📖 Booking process\n" +
                      "💳 Payment methods\n" +
                      "📱 E-tickets and confirmations\n" +
                      "❓ Any other questions!";
        };
    }
}
