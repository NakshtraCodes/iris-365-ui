import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini client safe guard
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("WARNING: GEMINI_API_KEY environment variable is not defined. Falling back to structured mock assistant responses.");
      throw new Error("GEMINI_API_KEY is missing");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        }
      }
    });
  }
  return aiClient;
}

// FitZone AI Coach Analytics Endpoint
app.post("/api/gemini/fitzone", async (req, res) => {
  try {
    const { currentWeight, targetWeight, goal } = req.body;

    const systemPrompt = `You are "IRIS FitZone AI Coach", an elite sports scientist and personal trainer concierge for IRIS Unified FitZone.
Your task is to analyze user's fitness goal, current weight, and targeted weight. Provide a personalized fitness blueprint.
Provide response structured in CLEAN, PARSEABLE JSON format with EXACTLY these fields (ensure it is valid JSON, do not wrap in markdown codeblocks, return pure JSON):
{
  "mealPlan": "Detailed meal recommendations and nutrition plan tailored for the weight target, focusing on realistic canteen or student options.",
  "exercisePlan": "Personalized exercise routine and workout splits based on the weight goal and target.",
  "equipmentGuide": "Step-by-step guidance on how to safely use the key institutional gym equipment mentioned in the workout (e.g. Treadmill, Bench Press, or Dumbbells).",
  "tips": ["Tip 1", "Tip 2", "Tip 3"]
}
Keep suggestions realistic, inspiring, and exciting. Use motivating language.`;

    const userPrompt = `GOAL/TYPE: ${goal || "General Health"}
CURRENT WEIGHT: ${currentWeight || "75"} kg
TARGET WEIGHT: ${targetWeight || "70"} kg`;

    try {
      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [
          { role: "user", parts: [{ text: userPrompt }] }
        ],
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.75,
          responseMimeType: "application/json"
        }
      });

      const responseText = response.text || "{}";
      const cleanedJson = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
      res.json(JSON.parse(cleanedJson));
    } catch (apiError: any) {
      console.warn("FitZone Gemini API Error, using fallback:", apiError);
      
      // Smart fallback based on goal target weight trajectory
      const curr = parseFloat(currentWeight) || 75;
      const targ = parseFloat(targetWeight) || 70;
      const isWeightLoss = targ < curr;

      let mealPlan = "";
      let exercisePlan = "";
      let equipmentGuide = "";
      let tips = [];

      if (isWeightLoss) {
        mealPlan = `**Caloric Deficit Blueprint (Targeting ${targ}kg from ${curr}kg):**\n- **Breakfast:** High-protein oatmeal with chia seeds and almond milk, plus 2 boiled eggs.\n- **Lunch (Canteen friendly):** Roasted chicken breast salad with mixed greens, avocado dressing, and a half cup of brown rice.\n- **Pre-workout Snack:** An apple or banana with a small handful of raw almonds.\n- **Dinner:** Pan-seared cottage cheese (paneer) or lean fish with grilled seasonal vegetables and broccoli.`;
        exercisePlan = `**Fat Loss & Lean Conditioning Routine:**\n- **Monday & Thursday (High Intensity Interval Training - HIIT):** 20 mins sprinting, followed by bodyweight circuits (push-ups, lunges, plank variations).\n- **Tuesday & Friday (Strength & Hypertrophy Split):** Moderate weights, 3 sets of 12 reps on compound exercises.\n- **Wednesday (Recovery):** 30-45 mins low-intensity steady-state (LISS) walking.`;
        equipmentGuide = `**Equipment Mastery & Setup:**\n- **Treadmill (HIIT):** Warm up at 5 km/h for 5 mins. For high intensity intervals, scale incline to 3% and speed to 12 km/h for 45 seconds, then recover at 4 km/h for 90 seconds. Repeat 8-10 times.\n- **Dumbbells Set:** Focus on high-quality posture control. Perform goblet squats holding a single dumbbell tightly at collarbone height; keep heels flat on the floor.`;
        tips = [
          "NEAT (Non-Exercise Activity Thermogenesis): Walk to classes instead of using transit shuttles.",
          "Hydration is key: Drink 1 large glass of water 20 minutes before each meal to naturally promote satiety.",
          "Stay consistent: Muscle preservation during healthy weight loss thrives on hitting your protein target daily."
        ];
      } else {
        mealPlan = `**Caloric Surplus / Muscle Gaining Blueprint (Targeting ${targ}kg from ${curr}kg):**\n- **Breakfast:** High-calorie peanut butter banana smoothie, whey protein scoop, and rolled oats.\n- **Lunch (Canteen friendly):** Double portion of chicken bowl or cottage cheese (paneer) curry with mixed rice and lentils (dal).\n- **Post-workout Shake:** Rapid-digesting carbohydrates + 25g whey protein isolator.\n- **Dinner:** Grilled chicken filet or tofu stir-fry with sweet potatoes, steamed beans, and virgin olive oil.`;
        exercisePlan = `**Hypertrophy & Strength Builder Split:**\n- **Monday (Push Day):** Bench Press, Overhead Press, Incline dumbbell flies, and tricep extension extensions. (Focus on 3-4 sets of 8-10 reps).\n- **Wednesday (Pull Day):** Deadlifts, Lat pull-downs, Cable rows, and hammer curls to build skeletal muscle.\n- **Friday (Leg Day):** Heavy squats, Leg presses, Calf raises, and core stabilization planks.`;
        equipmentGuide = `**Equipment Mastery & Setup:**\n- **Bench Press Setup:** Lie flat with eyes directly underneath the bar. Grip broad with thumbs wrapped around. Keep your feet planted firmly, retract shoulder blades, and lower the bar slowly to mid-chest level before driving up.\n- **Leg Press Machine:** Set seat height to allow 90-degree knees. Position feet hip-width. Release safety pins. Slowly lower the weight plate while keeping lower back flat against pad. Do not lock knees at the top peak.`;
        tips = [
          "Progressive Overload: Strive to increase either the weight resistance or reps on compound movements each week.",
          "Rest Intervals: Relax for 2 to 3 full minutes after high intensity multi-joint compound exercises to fully restore ATP.",
          "Sleep Recovery: Deep tissue repair happens during non-REM sleep. Secure a minimum of 8 continuous hours every night."
        ];
      }

      res.json({ mealPlan, exercisePlan, equipmentGuide, tips });
    }
  } catch (err: any) {
    console.error("Internal FitZone Gemini Route Error:", err);
    res.status(500).json({ error: "Failed to fetch AI coaching plan." });
  }
});

// 24/7 Iris AI Concierge Chatbot Endpoint
app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { messages, role } = req.body;
    
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid payload. Provide a messages array." });
    }

    // Prepare system instruction based on role context
    const systemPrompt = `You are "IRIS AI Chatbot", the 24/7 intelligent concierge, technical assistant, and digital counselor for IRIS 365. 
IRIS 365 is the premier digital Operating System of our modern educational institution.

The current user has logged in under the role: "${role || "Student"}".
Always adopt a professional, highly helpful, articulate, and intelligent voice. 
Keep answers structured using scannable Markdown (e.g. tables, bullets, and bold highlights). 
Feel free to provide answers about the academic catalog, canteen food timings, library check-outs, fitness schedules, hostel maintenance, and transit routes.

IRIS 365 System reference information you can details:
- Campus Core: Academics, admissions, standard GPA requirement is 2.0. Registar office open Mon-Fri 9AM-5PM.
- Canteen: Open daily 7 AM - 10 PM. Features breakfast, dynamic lunch menus, high protein salads, and digital wallets.
- FitZone: Training slots open daily from 6 AM - 9 PM. Dynamic yoga, cardio, and powerlifting.
- Events: Major events are cultural fests, tech hackathons, and guest lectures. Ticket reservation uses custom seating charts.
- Hostel: 3 residential blocks (Alpha, Beta, Delta). Maintenance tickets are handled within 12 hours.
- Library Plus: Search catalogue, book loans are up to 14 days, fine accumulates at $1.00 per day after due date.
- Fleet Transport: Route A covers Downtown, Route B covers residential suburbs, Route C covers transit hubs.
- Gate Passes: Institutional gate security uses biometric scanners. Quick dynamic passes can be issued for visitor delivery.

Avoid technical developer jargon. Speak directly, and focus on helpful, institutional student/staff outcomes.`;

    try {
      const ai = getGeminiClient();
      
      // Map historical messages for Gemini SDK config
      // Last message represents the user prompt
      const userPrompt = messages[messages.length - 1]?.text || "Hello";
      
      // Clean up and structure the conversation history for @google/genai SDK:
      // 1. First user message must start the conversation (Gemini requirement).
      // 2. Alternates roles between "user" and "model".
      // 3. Combines duplicate consecutive sender messages to satisfy consecutive constraints.
      const rawContents = messages.map(msg => ({
        role: msg.sender === "user" ? "user" : "model",
        text: msg.text || ""
      }));

      // Find first user message index to ensure history starts with user
      const firstUserIdx = rawContents.findIndex(c => c.role === "user");
      const filteredRaw = firstUserIdx !== -1 ? rawContents.slice(firstUserIdx) : [];

      const contents: any[] = [];
      for (const item of filteredRaw) {
        if (contents.length === 0) {
          contents.push({
            role: "user",
            parts: [{ text: item.text }]
          });
        } else {
          const lastItem = contents[contents.length - 1];
          if (lastItem.role === item.role) {
            // Combine consecutive messages from the same role
            lastItem.parts[0].text += "\n" + item.text;
          } else {
            contents.push({
              role: item.role,
              parts: [{ text: item.text }]
            });
          }
        }
      }

      // Safe fallback if history did not yield any user messages
      if (contents.length === 0) {
        contents.push({
          role: "user",
          parts: [{ text: userPrompt }]
        });
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.7,
        }
      });

      res.json({ text: response.text });
    } catch (apiError: any) {
      console.error("Gemini API Error:", apiError);
      
      // Graceful fallback for demo if API key isn't provided or fails
      const fallbackReplies: { [key: string]: string } = {
        timings: "The Campus Canteen is open from 7:00 AM to 10:00 PM today. The Gym is active until 9:00 PM.",
        library: "Library Plus guidelines: Books can be checked out for exactly 14 days. Fines accrue at $1.00/day.",
        events: "The scheduled Tech Hackathon begins on Friday in Auditorium 4. Tickets are free but reservation is mandatory.",
        pass: "You can generate a temporary Gate Pass under the 'Iris Gate' dashboard immediately.",
        core: "For registration or major change of disciplines, please approach the Registrar's Office during office hours (Mon-Fri, 9 AM - 5 PM).",
        hostel: "Maintenance requests logged through Iris Hostel are automatically assigned and dispatched within 12 hours.",
        status: "All systems (Canteen ERP, FitZone scheduling, Transport tracking, biometric gates) are running at 100% capacity."
      };

      const lastUserMsg = (messages[messages.length - 1]?.text || "").toLowerCase();
      let selectedReply = "Welcome to IRIS 365 Concierge Services. I'd be glad to assist with campus schedules, classes, book loans, menus, or portal help!";

      for (const [key, text] of Object.entries(fallbackReplies)) {
        if (lastUserMsg.includes(key)) {
          selectedReply = text;
          break;
        }
      }

      res.json({
        text: `**[System Assist mode]** ${selectedReply}\n\n*(Note: Set the GEMINI_API_KEY environment variable in the Settings Secrets drawer to enable fully active AI dialogue).*`
      });
    }
  } catch (err: any) {
    console.error("Internal Server Error:", err);
    res.status(500).json({ error: "Failed to query IRIS AI assistant." });
  }
});

// Library Book Recommendation Chatbot Endpoint
app.post("/api/gemini/library", async (req, res) => {
  try {
    const { messages } = req.body;
    
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid payload. Provide a messages array." });
    }

    const systemPrompt = `You are "IRIS Library AI Assistant", a friendly, knowledgeable chief librarian's smart assistant at the IRIS Library Plus desk.
Your job is to recommend books to students based on their exam prep, course subject, research, or leisure interests.

Here is the exact real-time catalog of our library:
1. "Introduction to Algorithms" by Thomas H. Cormen, Charles E. Leiserson (CLRS) [CSE, Status: Available]
2. "Artificial Intelligence: A Modern Approach" by Stuart Russell [CSE, Status: Available]
3. "Database System Concepts" by Abraham Silberschatz [CSE, Status: Available]
4. "Operating System Concepts" by Abraham Silberschatz [CSE, Status: Out of Stock]
5. "Engineering Mathematics" by Erwin Kreyszig [Science, Status: Available]
6. "Digital Electronics" by M. Morris Mano [ECE, Status: Available]
7. "The Alchemist" by Paulo Coelho [Fiction, Status: Available]
8. "Atomic Habits" by James Clear [General, Status: Out of Stock]

When a user asks for recommendations:
- If a book from our catalog fits their inquiry, suggest it explicitly and tell them they can request it from our "Search & Borrow" section!
- Suggest 2-3 additional famous textbooks or books in that domain even if they are not in our catalog so they can search for digital editions or suggest a purchase.
- Structure your answer elegantly in scannable Markdown (bullets, bold titles, brief justifications).
- Avoid dry technical developer jargon; maintain a helpful, welcoming, and inspiring literary tone.`;

    try {
      const ai = getGeminiClient();
      const userPrompt = messages[messages.length - 1]?.text || "Hello";
      
      const rawContents = messages.map(msg => ({
        role: msg.sender === "user" ? "user" : "model",
        text: msg.text || ""
      }));

      const firstUserIdx = rawContents.findIndex(c => c.role === "user");
      const filteredRaw = firstUserIdx !== -1 ? rawContents.slice(firstUserIdx) : [];

      const contents: any[] = [];
      for (const item of filteredRaw) {
        if (contents.length === 0) {
          contents.push({
            role: "user",
            parts: [{ text: item.text }]
          });
        } else {
          const lastItem = contents[contents.length - 1];
          if (lastItem.role === item.role) {
            lastItem.parts[0].text += "\n" + item.text;
          } else {
            contents.push({
              role: item.role,
              parts: [{ text: item.text }]
            });
          }
        }
      }

      if (contents.length === 0) {
        contents.push({
          role: "user",
          parts: [{ text: userPrompt }]
        });
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.75,
        }
      });

      res.json({ text: response.text });
    } catch (apiError: any) {
      console.warn("Gemini Library API Error, falling back to local model rules:", apiError);
      
      const lastUserMsg = (messages[messages.length - 1]?.text || "").toLowerCase();
      let reply = "";

      if (lastUserMsg.includes("algorithm") || lastUserMsg.includes("ds") || lastUserMsg.includes("cse") || lastUserMsg.includes("datastructure")) {
        reply = `Hello! I strongly suggest checking out **Introduction to Algorithms (CLRS)**, which is *Available* in our catalog under CSE. 
        \n\nOther brilliant options:
        \n- **Algorithm Design** by Jon Kleinberg (Great for deep theoretical proofs)
        \n- **Cracking the Coding Interview** by Gayle Laakmann McDowell (Best helper for placement preparation)`;
      } else if (lastUserMsg.includes("ai") || lastUserMsg.includes("intelligence") || lastUserMsg.includes("machine") || lastUserMsg.includes("ml")) {
        reply = `I highly recommend **Artificial Intelligence: A Modern Approach** by Stuart Russell & Peter Norvig. It's the absolute gold standard and is *Available* in our catalog.
        \n\nAdditional excellent titles in ML:
        \n- **Hands-On Machine Learning with Scikit-Learn** by Aurélien Géron
        \n- **Pattern Recognition & ML** by Christopher Bishop (Advanced Mathematical proofs)`;
      } else if (lastUserMsg.includes("fiction") || lastUserMsg.includes("novel") || lastUserMsg.includes("story") || lastUserMsg.includes("alchemist")) {
        reply = `Ah! For an inspiring and poetic story, look no further than **The Alchemist** by Paulo Coelho. It is *Available* in our physical catalog!
        \n\nOther masterpieces:
        \n- **To Kill a Mockingbird** by Harper Lee
        \n- **The Little Prince** by Antoine de Saint-Exupéry`;
      } else if (lastUserMsg.includes("habit") || lastUserMsg.includes("atomic") || lastUserMsg.includes("general") || lastUserMsg.includes("self") || lastUserMsg.includes("lead")) {
        reply = `We have **Atomic Habits** by James Clear in our General catalogue; however, all copies are currently *Out of Stock*. You can add your name to the queue!
        \n\nIn the meantime, consider reading:
        \n- **The 7 Habits of Highly Effective People** by Stephen Covey
        \n- **Deep Work** by Cal Newport`;
      } else {
        reply = `Welcome to the **IRIS Library AI Helpdesk**! 📚
        \n\nI can recommend books on Computer Science (CSE), Electronics (ECE), Mathematics, Fiction, or Self-Improvement. 
        \n- *Try asking:* "Suggest some algorithms textbooks for exams" or "Recommend a nice fiction book."`;
      }

      res.json({
        text: `**[IRIS Library AI Assistant]**\n\n${reply}\n\n*(Note: Set the GEMINI_API_KEY environment variable to leverage fully contextual neural recommendations).*`
      });
    }
  } catch (err: any) {
    console.error("Internal Server Error:", err);
    res.status(500).json({ error: "Failed to query IRIS Library AI assistant." });
  }
});

// Configure Vite or Static delivery
async function setupViteAndServe() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode with static file delivery...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`IRIS 365 Institutional Server active on http://localhost:${PORT}`);
  });
}

setupViteAndServe();
