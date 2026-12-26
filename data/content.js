/* =====================================================================
   SITE CONTENT — edit this file to update the website.
   No coding needed: change the text between the quotes, then push.
   Next.js turns this into real pages (one per prompt) + sitemap.
   Image paths below live in public/ — write them without "public/".
   ===================================================================== */

export const SITE = {
  name: "CrawlWithIndrajit Prompts",
  url: "https://crawlwithindrajit-prompts.vercel.app", // change when you buy a domain
  title: "AI Prompts for Riders & Creators — Free Prompts, Reel Kits | CrawlWithIndrajit",
  description: "Free, tested AI prompts for ChatGPT and Gemini to create cinematic images and reels of your bike — plus the exact editing workflow. Prompt packs and Claude skills coming soon.",
  ogImage: "assets/images/og/home.jpg", // home page link preview (made from scripts/og-home.html)
  handle: "crawlwithindrajit",
  instagram: "https://www.instagram.com/crawlwithindrajit/",
  dm: "https://ig.me/m/crawlwithindrajit", // opens an Instagram DM
  youtube: "https://www.youtube.com/@indrajitpal02",
  youtubeName: "Indrajit Pal",
  youtubeChannelId: "UCBU4Wvjy9xXRbDBxWWR-I2w", // latest videos are pulled from YouTube every hour
  googleVerification: "qk_z3i3lw-ght1tn-V_4z3EIq2v1vC_8qscRFaMpXO4", // Google Search Console (HTML tag method)
  owner: "Indrajit",          // name shown on About + policy pages (use your legal name before selling)
  contactEmail: "",           // public email for customers — shown on Contact + policy pages when filled
  location: "India",
  analytics: true,            // Vercel Web Analytics (page views, no cookies)
};

/* ---------------------------------------------------------------------
   ABOUT (home page). photo: path to a square photo, or "" for the logo badge.
   --------------------------------------------------------------------- */
export const ABOUT = {
  title: "The rider behind the prompts",
  photo: "assets/images/about/indrajit-pulsar-n160.jpg",
  paragraphs: [
    "Hey, I'm Indrajit — a rider who got hooked on turning real bike photos into AI-made worlds. @crawlwithindrajit is where those edits live.",
    "Every prompt on this site is one I've tested on my own bike first and actually used in a reel. If it doesn't hold up — wrong decals, melted wheels, a bike that isn't yours — it doesn't get posted.",
    "Free prompts stay free. Prompt packs, reel kits and Claude skills are next, for creators who want the full workflow done for them.",
  ],
  facts: [
    { label: "Rides", value: "Bajaj Pulsar N160" },
    { label: "Creates with", value: "ChatGPT · Gemini · Edits" },
    { label: "Based in", value: "India" },
  ],
  // "From the garage" gallery. type: "image" or "video" (videos loop silently). shape: "wide" or "tall".
  gallery: [
    { type: "image", src: "assets/images/garage/lakeside-cinematic.jpg", alt: "Indrajit standing beside his black Pulsar N160 by a lake at night with city towers behind", shape: "wide" },
    { type: "video", src: "assets/videos/garage/night-headlight.mp4", poster: "assets/videos/garage/night-headlight.jpg", alt: "Pulsar N160 headlight glowing at night", shape: "tall" },
    { type: "video", src: "assets/videos/garage/night-parked.mp4", poster: "assets/videos/garage/night-parked.jpg", alt: "Pulsar N160 parked on a quiet street at night", shape: "tall" },
    { type: "video", src: "assets/videos/garage/pulsar-badge.mp4", poster: "assets/videos/garage/pulsar-badge.jpg", alt: "Close-up of the Pulsar badge on the fuel tank", shape: "wide" },
    { type: "video", src: "assets/videos/garage/front-field.mp4", poster: "assets/videos/garage/front-field.jpg", alt: "Front view of the Pulsar N160 parked in a green field", shape: "wide" },
  ],
};

/* ---------------------------------------------------------------------
   YOUTUBE — the build pulls your latest videos from YouTube automatically.
   This list is only used if YouTube can't be reached during a deploy.
   --------------------------------------------------------------------- */
export const YOUTUBE = {
  fallback: {
    videos: [
      { id: "1KJ5soGAiKI", title: "Kolkata During Diwali Hits Different 🪔✨" },
      { id: "owfes3Jtgvs", title: "My First Ever Moto Vlog! 🏍️ Let's Go" },
    ],
    shorts: [
      { id: "mqpsCilBYdk", title: "3 Petrol Pump Myths" },
      { id: "Xwsfm1cT8Bw", title: "N160 Owners, You NEED This! 👀" },
      { id: "a_g0rOw_GP8", title: "Mileage Gir Gaya? 👀" },
      { id: "9-ydS7asH18", title: "Our Machines Deserve A Day Too 🛠️🏍️" },
    ],
  },
};

/* ---------------------------------------------------------------------
   HERO COCKPIT (top of the home page) — pictures shown on the bike's screen.
   slug: the prompt it links to.  line: the text that gets typed (keep it short).
   Use real results only.
   --------------------------------------------------------------------- */
export const HERO_RIDES = [
  { slug: "bike-guardian-transformation", image: "assets/images/prompts/bike-guardian-transformation/result-robot.jpg", line: "my Pulsar N160, standing up as a robot", alt: "Robot built from a Pulsar N160 on a dark street" },
  { slug: "sheru-bhai-photo", image: "assets/images/prompts/sheru-bhai-photo/result-street-night.jpg", line: "me and Sheru Bhai, festive street, warm string lights", alt: "Indrajit with Sheru Bhai the white lion on a festive street at night" },
  { slug: "sheru-bhai-photo", image: "assets/images/prompts/sheru-bhai-photo/result-gh-sign.jpg", line: "same night, same bike, now with a lion beside me", alt: "Indrajit leaning on his bike beside Sheru Bhai" },
];

/* ---------------------------------------------------------------------
   PROMPT LIBRARY — newest first. Copy a whole { ... } block to add one.

   slug:        short unique id → page lives at /prompts/<slug>/
   seoTitle:    title Google shows (keep under ~60 characters)
   description: text Google shows under the title (~150 characters)
   keywords:    words people would search for
   category:    "Image Series", "Reel", "Video", "Image" ... (filters build themselves)
   price:       "Free" for now. Later e.g. "₹199".
   cover:       image on the card;  ogImage: 1200×630 .jpg for link previews
   images:      result images, shown one above another
   reel:        link to the Instagram reel → embedded on the page
   video:       the finished video as a file on this site (instead of an Instagram link)
   fields:      the "Customize your prompt" boxes (optional)
   prompt:      the prompt text between the backticks ` `
                use {{key}} for a field, {{#key}}…{{/key}} for optional text
   steps, faq:  shown on the prompt page
   --------------------------------------------------------------------- */
export const PROMPTS = [
  {
    slug: "bike-guardian-transformation",
    title: "Your Bike Wakes Up: Street Blackout",
    seoTitle: "Bike to Robot AI Video Prompt: Street Blackout (Free)",
    description: "Free AI video prompt: the lights on your street go out, your bike rises as a robot and brings the power back. Full shot list, sound design, easy to customize.",
    keywords: ["Google Flow bike prompt", "bike transformation AI prompt", "bike to robot AI video", "bike robot reel prompt", "AI video prompt bike", "motorcycle robot AI video", "phonk bike reel AI"],
    published: "2026-12-26",
    updated: "2026-12-27",
    category: "Video",
    price: "Free",
    summary: "The lights on your own street die one by one. Your bike wakes in the dark, rises as a robot and hits the road so hard the power comes back.",
    tools: ["Google Flow", "Kling"],
    output: "1 video · 9:16 · up to 15 sec",
    cover: "assets/images/prompts/bike-guardian-transformation/cover.jpg",
    ogImage: "assets/images/prompts/bike-guardian-transformation/og.jpg",
    reel: "https://www.instagram.com/p/Dha-9_2A0o3/", // Instagram post, shown next to the video
    video: "assets/videos/prompts/n160-robot-example.mp4", // plays on the page
    videoTitle: "See an example",
    imagesTitle: "Example", // change to "Real results" once there is a Street Blackout video
    reelText: "My own N160 as a robot. I made this one with a different prompt, so yours will follow the Street Blackout story instead.",
    stepsTitle: "Make the video",
    images: [
      { src: "assets/images/prompts/bike-guardian-transformation/result-robot.jpg", caption: "My N160 as a robot · different prompt", alt: "AI example: a black and red robot built from a Pulsar N160, with N160 badges on its chest, gold forks and glowing red eyes, standing on a street at night" },
    ],
    inputsTitle: "What to upload",
    inputsText: "Your bike, your bike key and your street at night. If your tool only takes a few images, use the side view, the key and the street.",
    inputs: [
      { src: "assets/images/prompts/bike-guardian-transformation/input-side.jpg", label: "Side", tip: "The whole bike in daylight. The most important one." },
      { src: "assets/images/prompts/bike-guardian-transformation/input-front.jpg", label: "Front", tip: "Headlight on, so the robot's eyes match it." },
      { src: "assets/images/prompts/bike-guardian-transformation/input-rear.jpg", label: "Rear", tip: "Tail light, seat and exhaust." },
      { src: "assets/images/prompts/bike-guardian-transformation/input-street.jpg", label: "Street", tip: "Your street at night, lights on. Keep house numbers out." },
    ],
    fields: [
      { key: "model", label: "Make & model (optional)", type: "text", default: "", placeholder: "e.g. Bajaj Pulsar N160" },
      { key: "key", label: "Bike key", type: "select", default: "the exact key in the attached key photo, with the same shape, colour and keychain", options: [
        { value: "the exact key in the attached key photo, with the same shape, colour and keychain", label: "Yes, I'm adding a key photo" },
        { value: "", label: "No key in the video" },
      ]},
      { key: "street", label: "Where it happens", type: "select", default: "My own street, exactly as in the attached street photo: same houses, walls, wires, poles and road surface. Show it at night.", options: [
        { value: "My own street, exactly as in the attached street photo: same houses, walls, wires, poles and road surface. Show it at night.", label: "My street (upload a photo)" },
        { value: "A narrow Indian residential lane at night, with parked scooters, hanging wires, closed shutters and a wet road.", label: "Indian lane (no photo needed)" },
        { value: "An empty service road under a city flyover at night, with concrete pillars and a row of tall street lights.", label: "Under a flyover (no photo needed)" },
      ]},
      { key: "line", label: "What the robot says", type: "text", default: "This street is mine.", placeholder: "Keep it under 6 words" },
      { key: "voice", label: "Language", type: "select", default: "English", options: [
        { value: "English", label: "English" }, { value: "Hindi", label: "Hindi" }, { value: "Bengali", label: "Bengali" },
      ]},
      { key: "mood", label: "Robot's mood", type: "select", default: "furious but controlled, like it is holding back", options: [
        { value: "furious but controlled, like it is holding back", label: "Furious" },
        { value: "ice cold and silent, with slow, heavy movements", label: "Ice cold" },
        { value: "fearless and heroic", label: "Heroic" },
      ]},
      { key: "music", label: "Music", type: "select", default: "An original dark phonk beat with distorted bass and a cowbell pattern. It stays low and tense until the punch, drops at full power on the impact, and cuts out completely while the robot speaks.", options: [
        { value: "An original dark phonk beat with distorted bass and a cowbell pattern. It stays low and tense until the punch, drops at full power on the impact, and cuts out completely while the robot speaks.", label: "Phonk drop" },
        { value: "Original heavy dhol and tasha drums. They build slowly, hit hardest on the impact, and cut out completely while the robot speaks.", label: "Dhol & tasha" },
        { value: "No music. Sound effects only, so I can add my own track.", label: "None (I'll add my own)" },
      ]},
      { key: "length", label: "Video length", type: "select", default: "15 seconds. Use the timings below.", options: [
        { value: "15 seconds. Use the timings below.", label: "15 seconds" },
        { value: "10 seconds. Keep the same order and shorten every shot in proportion.", label: "10 seconds" },
        { value: "8 seconds. Keep the same order, shorten every shot in proportion and make the opening very quick.", label: "8 seconds" },
      ]},
    ],
    prompt: `Create a vertical 9:16 video that looks like real phone footage of something impossible. One continuous take, no cuts.
Length: {{length}}

THE STORY
A blackout swallows my street. My parked motorcycle wakes up in the dark, rises as a robot, and strikes the road so hard that the power comes back.

LOCK MY BIKE (most important)
The attached bike photos show my real motorcycle.{{#model}} It is a {{model}}.{{/model}}
- Copy its paint, stickers, tank, headlight, forks, wheels, exhaust, mirrors and accessories exactly as they are.
- Use the same bike in the first frame, inside the robot, and in the last frame.
- If a detail is not visible in the photos, keep it plain. Do not invent badges, colours or parts.

{{#key}}LOCK MY KEY
My hand holds {{key}}. Keep it in my hand the whole time, always the right size.

{{/key}}LOCK MY STREET
{{street}}
Its layout must not change during the video.

THE ROBOT
An original machine, close to three metres tall, built only from my bike's own parts:
- Headlight: a single wide visor instead of two eyes. It is the brightest thing in the scene.
- Fuel tank: split down the middle into two chest plates, with hot orange light in the gap.
- Front forks: the forearms. The front wheel spins inside the right fist.
- Rear wheel: sits between the shoulder blades and turns slowly.
- Exhaust: runs along the ribs and breathes out heat haze.
Its attitude is {{mood}}. It must not resemble any robot from a film, show, game or toy.

SHOT BY SHOT
[0:00-0:02] I am filming my street while walking. It is quiet. My bike is parked at the side, about ten steps ahead.{{#key}} My key swings from my fingers at the bottom of the frame.{{/key}}
[0:02-0:04] The furthest street light bursts and dies. Then the next one, and the next, racing towards me until everything is black. My breathing gets loud and the phone shakes.
[0:04-0:05] Total darkness for a moment. Then one white beam snaps on: my bike's headlight, pointing straight into the lens.
[0:05-0:08] The beam rises. In its glow I see pieces of the change: forks locking into arms, tank plates splitting, a wheel spinning up inside a fist, sparks on the road. I stumble backwards as it stands to its full height.
[0:08-0:10] The robot steps into the middle of the road, turns its visor on me and leans down until it fills the frame. In {{voice}}, in a deep, rough, metallic voice, it says: "{{line}}"
[0:10-0:12] It pulls back its right arm, the wheel in its fist screaming, and slams the fist into the road. Cracks of orange light shoot along the ground. A wall of dust and air knocks the camera low.
[0:12-0:13] The street lights explode back on, one after another, running away from me down the whole street.
[0:13-0:15] The dust clears. The robot is gone. My bike stands in the middle of the road, exactly as in the photos, engine running, headlight cutting through the dust.{{#key}} I raise my key towards it, and the indicators blink once in reply.{{/key}} Hold on it.

CAMERA
Handheld phone, slightly wide lens. Real mistakes: focus hunting in the dark, exposure jumping when the beam hits the lens, a hard jolt on the impact. Stay low so the robot looks huge.

LIGHT AND WEIGHT
Before the blackout, use only the street lights. During it, use only the headlight, the orange glow and the sparks. Every step shakes dust loose, wires swing, and parked vehicles rock on the impact.

SOUND
Street lights popping, closer each time. Silence and my breathing. A relay click, then a rising engine growl. Metal locking in heavy, separate hits. A deep boom on the punch with a short ringing in the ears. Finish on the engine idling.
Music: {{music}}

DO NOT SHOW
Extra people, injuries, damaged homes, on-screen text, watermarks, melting metal, changing colours, or a different bike at the end.`,
    steps: [
      { title: "Take the photos", text: "Your bike from the side, front and rear, a close-up of the bike key on a plain surface, and your street at night. Leave out house numbers and other people's number plates." },
      { title: "Open Google Flow", text: "Sign in with your Google account, start a new project and choose Video in the prompt box.", link: { href: "https://flow.google.com/", label: "Open Flow" } },
      { title: "Add bike and key images", text: "Add your bike and key photos as ingredients, then the street photo. Ingredients are the reference images Flow keeps consistent. If it limits how many you can add, keep the bike's side view, the key and the street." },
      { title: "Paste the prompt", text: "Customize the prompt above, copy it and paste it into Flow. Set the shape to 9:16 and the longest length you're offered, and pick the same length in the customizer." },
      { title: "Generate and choose", text: "Make two or three versions. Check that the bike looks right in the last shot, then download the best one." },
      { title: "Edit & post", text: "Open Instagram Edits, line up the music drop with the punch, then post it and tag @crawlwithindrajit." },
    ],
    faq: [
      { q: "Is this bike transformation prompt free?", a: "Yes. Copy it, customize it and use it as many times as you like." },
      { q: "Which AI tool can make this video?", a: "I use Google Flow. Any tool that accepts reference images and can create sound works too, such as Kling. Limits, clip lengths and prices differ between tools and change often, so check yours first." },
      { q: "Do I have to upload a photo of my street?", a: "No. Choose the Indian lane or the flyover under Where it happens, and upload only the bike and key photos." },
      { q: "Do I need the bike key photo?", a: "It's optional. It makes the video feel personal, because your own key is in your hand. Choose No key in the video if you don't want it." },
      { q: "My tool can't make 15 seconds. What should I do?", a: "Choose 8 or 10 seconds, or make it in two parts. Use the last frame of the first part as the starting image of the second." },
      { q: "My bike looks different at the end. What can I do?", a: "Use sharper photos, especially the side view, and run it again. Shorter videos also keep the bike more consistent." },
      { q: "Can the robot speak Hindi or Bengali?", a: "Yes. Choose the language and type your own line above. Very short lines sound the most natural." },
    ],
  },
  {
    slug: "sheru-bhai-photo",
    title: "Create Your Own Picture with Sheru Bhai",
    seoTitle: "Sheru Bhai AI Prompt: Your Photo with the White Lion (Free)",
    description: "Free ChatGPT & Gemini prompt to put yourself in a photo with Sheru Bhai — the white lion in a luxury suit and gold chains. Reference image included.",
    keywords: ["Sheru Bhai AI prompt", "Sheru Bhai photo", "white lion AI photo", "lion in suit AI image", "ChatGPT photo with lion", "AI photo editing prompt"],
    published: "2026-11-21",
    category: "Image",
    price: "Free",
    summary: "Upload your photo and the Sheru Bhai reference — get a real-looking photo of you with the stylish white lion in an ivory suit and heavy gold chains.",
    tools: ["ChatGPT", "Gemini"],
    output: "1 photo · photorealistic",
    stepsTitle: "Make yours",
    reelText: "The full Sheru Bhai photo set on Instagram — swipe through the carousel.",
    cover: "assets/images/prompts/sheru-bhai-photo/result-street-night.jpg",
    ogImage: "assets/images/prompts/sheru-bhai-photo/og.jpg",
    reel: "https://www.instagram.com/p/Dfpw74AktqR/", // Instagram post (carousel)
    images: [
      { src: "assets/images/prompts/sheru-bhai-photo/result-street-night.jpg", caption: "Festive street at night", alt: "AI photo of Indrajit on a festive Indian street at night with Sheru Bhai, a white lion in an ivory suit and gold chains, resting an arm on his shoulder" },
      { src: "assets/images/prompts/sheru-bhai-photo/result-gh-sign.jpg", caption: "With the N160", alt: "AI photo of Indrajit leaning on his Pulsar N160 beside Sheru Bhai the white lion in a white suit" },
      { src: "assets/images/prompts/sheru-bhai-photo/result-royal-sofa.jpg", caption: "Royal lounge", alt: "AI photo of Indrajit giving a thumbs up on a golden sofa next to Sheru Bhai the white lion" },
    ],
    compare: {
      title: "From my photo to Sheru Bhai",
      text: "Drag the slider: the original photo on the left, the same shot after this prompt on the right.",
      ratio: "3 / 4",
      before: "assets/images/prompts/sheru-bhai-photo/before-real.jpg", beforeLabel: "Original",
      after: "assets/images/prompts/sheru-bhai-photo/result-gh-sign.jpg", afterLabel: "With Sheru Bhai",
      alt: "Slider comparing the original photo of Indrajit with his bike and the AI version with Sheru Bhai",
    },
    inputsTitle: "What to upload",
    inputsText: "Two images go into the AI: a clear photo of you, and the Sheru Bhai reference so the lion looks the same every time. Download the reference below.",
    inputs: [
      { src: "assets/images/prompts/sheru-bhai-photo/before-real.jpg", label: "Your photo", tip: "Face clearly visible, good light. Half or full body works best." },
      { src: "assets/images/prompts/sheru-bhai-photo/sheru-bhai-reference.jpg", label: "Sheru Bhai reference", tip: "Keeps his mane, sunglasses, suit and gold chains consistent.", download: "sheru-bhai-reference.jpg" },
    ],
    fields: [
      { key: "side", label: "Sheru Bhai stands on", type: "select", default: "Allow me to choose whether Sheru Bhai appears on my left or right.", options: [
        { value: "Allow me to choose whether Sheru Bhai appears on my left or right.", label: "Whichever looks natural" },
        { value: "Place Sheru Bhai on my right side.", label: "My right" },
        { value: "Place Sheru Bhai on my left side.", label: "My left" },
      ]},
      { key: "pose", label: "Sheru Bhai's pose", type: "select", default: "He can stand or sit depending on the original photograph.", options: [
        { value: "He can stand or sit depending on the original photograph.", label: "Match my photo" },
        { value: "He should be standing.", label: "Standing" },
        { value: "He should be sitting beside me.", label: "Sitting" },
      ]},
      { key: "background", label: "Background", type: "select", default: "Maintain the original photograph's background wherever possible.", options: [
        { value: "Maintain the original photograph's background wherever possible.", label: "Keep my photo's background" },
        { value: "Replace the background with a busy Indian street at night with festive string lights.", label: "Festive street at night" },
        { value: "Replace the background with a royal lounge with a golden sofa and warm lamp light.", label: "Royal golden lounge" },
        { value: "Replace the background with a luxury car showroom with dramatic lighting.", label: "Luxury showroom" },
      ]},
    ],
    prompt: `Create an ultra-realistic, professional, cinematic photograph featuring me and Sheru Bhai together.

1. Preserve My Identity
* Use my uploaded photograph as the exact identity reference.
* Keep my face, facial structure, hairstyle, hair colour, skin tone and facial hair unchanged.
* Preserve my original clothing, colours, accessories and body proportions.
* Do not beautify, redesign or replace my appearance.
* Make me look natural and realistic.

2. Sheru Bhai – Character Identity (VERY IMPORTANT)
Recreate Sheru Bhai with these consistent characteristics:
* A majestic, realistic anthropomorphic white lion.
* Thick, fluffy, voluminous white/cream-coloured mane.
* Realistic lion face, expressive eyes and detailed white fur.
* Stylish black sunglasses.
* Premium ivory-white three-piece luxury suit with matching waistcoat and trousers.
* Multiple heavy, shiny gold chains around his neck.
* A large, luxurious gold medallion pendant.
* Premium gold wristwatch.
* Confident, powerful and friendly personality.

Keep Sheru Bhai's appearance consistent with the uploaded reference image. Do not change his fur colour, face, mane, outfit or signature gold jewellery.

3. Composition and Position
* Place Sheru Bhai naturally beside me.
* {{pose}}
* His arm can rest casually over my shoulder.
* Maintain realistic human-to-lion proportions.
* {{side}}
* Make both subjects look naturally present in the same photograph.

4. Professional Photography
* Photorealistic Photoshop-quality compositing.
* Perfectly matched lighting and shadows.
* Realistic skin, fur, fabric and jewellery textures.
* Natural perspective and proportions.
* Cinematic colour grading.
* Professional DSLR photography quality.
* Detailed background integration.
* No artificial-looking edges or pasted-on appearance.

5. Final Output
* Ultra HD / 4K quality.
* Sharp facial details.
* Professional cinematic finish.
* {{background}}
* No unnecessary text, logos or watermarks.
* Exactly two main subjects: me and Sheru Bhai.

Final instruction: Make this look like a real photograph taken together, not an AI-generated collage. Prioritise identity preservation and Sheru Bhai's consistent character appearance.`,
    steps: [
      { title: "Get the two images", text: "Download the Sheru Bhai reference from this page and pick a clear photo of yourself." },
      { title: "Upload both", text: "Open ChatGPT, or another AI image tool that accepts reference images, and upload your photo and the reference together." },
      { title: "Customize & paste", text: "Choose side, pose and background above, copy the prompt and send it. Ask for a redo if the lion doesn't match the reference." },
      { title: "Post & tag", text: "Share it with #SheruBhai and tag @crawlwithindrajit. Your photo. Your style. Sheru Bhai's swag." },
    ],
    faq: [
      { q: "Is the Sheru Bhai prompt free?", a: "Yes. Copy it, customize it and use it as often as you like." },
      { q: "Why do I need the reference image?", a: "Without it, every AI draws a different-looking lion. The reference keeps Sheru Bhai's face, mane, sunglasses, suit and gold chains the same in every photo." },
      { q: "Which photo of me works best?", a: "A clear, well-lit photo where your face is fully visible, ideally half or full body. Group photos don't work well — the prompt expects exactly you and Sheru Bhai." },
      { q: "Can I choose which side Sheru Bhai stands on?", a: "Yes. Use \"Sheru Bhai stands on\" in Customize your prompt before copying." },
      { q: "Is my photo uploaded to this website?", a: "No. You upload your photo directly to the AI tool you use, under that tool's own privacy terms. Nothing you upload passes through this site." },
    ],
  },
  {
    slug: "gta-san-andreas-vehicle-story",
    title: "Turn Your Vehicle Into a GTA San Andreas Story",
    seoTitle: "GTA San Andreas AI Prompt: Put Your Bike in GTA (Free)",
    description: "Free ChatGPT & Gemini prompt that puts your real bike or car into GTA San Andreas — 9 cinematic scenes with CJ. Customize it, copy it, make the reel.",
    keywords: ["GTA San Andreas AI prompt", "GTA style bike image", "ChatGPT GTA prompt", "Gemini GTA prompt", "AI bike reel", "CJ AI image"],
    published: "2026-11-21",
    category: "Image Series",
    price: "Free",
    summary: "Upload 2–3 photos of your bike or car. The AI keeps your exact vehicle and drops it into Los Santos with CJ — 9 cinematic scenes.",
    tools: ["ChatGPT", "Gemini"],
    output: "9 images · 16:9",
    cover: "assets/images/prompts/gta-san-andreas-vehicle-story/scene-1-petrol-pump.webp",
    ogImage: "assets/images/prompts/gta-san-andreas-vehicle-story/og.jpg",
    reel: "https://www.instagram.com/reel/Df70GgeAJz1/",
    // Before/after slider: same bike, real photo vs AI result
    compare: {
      title: "Same bike, two worlds",
      text: "Drag the slider: my real Pulsar N160 on the left, the AI result from this prompt on the right.",
      before: "assets/images/prompts/gta-san-andreas-vehicle-story/real-side.jpg", beforeLabel: "Real photo",
      after: "assets/images/prompts/gta-san-andreas-vehicle-story/scene-1-petrol-pump.webp", afterLabel: "AI result",
      alt: "Slider comparing a real photo of a black Pulsar N160 with the GTA San Andreas style AI image",
    },
    // "What to upload" — the real photos that went into the AI
    inputsTitle: "The photos that went in",
    inputsText: "These are the real photos I uploaded with the prompt. Shoot yours the same way — clear, well-lit, whole bike in frame.",
    inputs: [
      { src: "assets/images/prompts/gta-san-andreas-vehicle-story/input-side.jpg", label: "Side", tip: "Full side profile in daylight — shows decals, wheels and shape." },
      { src: "assets/images/prompts/gta-san-andreas-vehicle-story/input-front.jpg", label: "Front", tip: "Headlight, mirrors and number plate." },
      { src: "assets/images/prompts/gta-san-andreas-vehicle-story/input-rear.jpg", label: "Rear", tip: "Tail light and rear design." },
    ],
    images: [
      { src: "assets/images/prompts/gta-san-andreas-vehicle-story/scene-1-petrol-pump.webp", caption: "Scene 1 · Petrol Pump", alt: "AI image of CJ from GTA San Andreas refuelling a black sports motorcycle at a Los Santos petrol pump" },
      { src: "assets/images/prompts/gta-san-andreas-vehicle-story/scene-7-romantic.webp",    caption: "Scene 7 · Romantic Scene", alt: "AI image of CJ gifting red roses to a woman at sunset with a motorcycle parked in GTA San Andreas style" },
    ],
    fields: [
      { key: "vehicle", label: "Your vehicle", type: "select", default: "vehicle", options: [
        { value: "vehicle", label: "Any (auto-detect)" },
        { value: "motorcycle", label: "Motorcycle" },
        { value: "scooter", label: "Scooter" },
        { value: "car", label: "Car" },
        { value: "SUV", label: "SUV" },
      ]},
      { key: "model", label: "Make & model (optional)", type: "text", default: "", placeholder: "e.g. Royal Enfield Classic 350" },
      { key: "ratio", label: "Image shape", type: "select", default: "16:9 landscape", options: [
        { value: "16:9 landscape", label: "16:9 landscape (posts, YouTube)" },
        { value: "9:16 vertical portrait", label: "9:16 vertical (Reels, Stories)" },
      ]},
      { key: "police", label: "Police in the police scene", type: "select", default: "an Indian", options: [
        { value: "an Indian", label: "Indian" },
        { value: "an American", label: "American" },
        { value: "a British", label: "British" },
        { value: "a local", label: "Local / generic" },
      ]},
      { key: "partner", label: "Person in the romantic scene", type: "select", default: "a woman", options: [
        { value: "a woman", label: "A woman" },
        { value: "a man", label: "A man" },
        { value: "my partner", label: "My partner" },
      ]},
      { key: "scenes", label: "Scenes to include", type: "list", items: [
        { label: "Petrol Pump",        text: "CJ refuelling my {{vehicle}}. If it is a motorcycle, place the fuel nozzle correctly at the tank filler cap." },
        { label: "Police Encounter",   text: "CJ standing beside my {{vehicle}} while {{police}} traffic police officer checks documents or issues a fine." },
        { label: "Vehicle Photoshoot", text: "CJ taking a photograph of my {{vehicle}} during a beautiful sunset." },
        { label: "Group Ride",         text: "CJ and two GTA-style characters travelling together on my motorcycle, if suitable for the vehicle." },
        { label: "Vehicle Washing",    text: "CJ washing my {{vehicle}} outside his garage with a bucket, water and soap." },
        { label: "Garage Scene",       text: "CJ servicing or covering my {{vehicle}} inside a GTA-style garage." },
        { label: "Romantic Scene",     text: "CJ gifting flowers to {{partner}} while my {{vehicle}} is parked prominently nearby." },
        { label: "Sunset Moment",      text: "CJ sitting beside my {{vehicle}}, enjoying the Los Santos sunset." },
        { label: "Final Hero Shot",    text: "A beautiful cinematic final shot of my {{vehicle}} parked in a scenic Los Santos location." },
      ]},
    ],
    prompt: `PROMPT: Turn My Vehicle Into a GTA San Andreas Story!
I am uploading 2–3 real photographs of my {{vehicle}}.{{#model}} It is a {{model}}.{{/model}} Use these photographs as the primary visual reference and create a series of {{scenes.count}} separate cinematic images featuring my exact {{vehicle}} inside the world of Grand Theft Auto: San Andreas.

1. Vehicle accuracy – MOST IMPORTANT
* Keep my {{vehicle}} exactly like the uploaded photographs.
* Do not redesign, modify, customise or replace any part.
* Preserve the original colour, body shape, decals, graphics, wheels, tyres, headlights, mirrors, registration plate, accessories and proportions.
* Do not invent additional modifications.
* The {{vehicle}} must remain recognisable and consistent across all {{scenes.count}} images.
* Only change the surroundings, characters, environment, camera angle and lighting.

2. Visual style
* Recreate the classic GTA San Andreas gameplay aesthetic.
* Use CJ and other GTA-style characters.
* Include the original Los Santos atmosphere, palm trees, roads, houses, garages and city environments.
* Add the classic GTA HUD elements: game logo, mini-map, time, health bar and money display.
* Use cinematic lighting, realistic shadows and nostalgic early-2000s video-game graphics.
* Make every image look like an actual GTA San Andreas gameplay screenshot.

3. Create these {{scenes.count}} individual scenes:
{{scenes}}

4. Image output requirements
* Generate {{scenes.count}} SEPARATE images, not a collage or grid.
* Aspect ratio: {{ratio}}.
* High resolution and cinematic composition.
* Keep my {{vehicle}} clearly visible in every scene.
* Maintain consistent vehicle identity throughout the series.
* Use different camera angles and environments for each scene.
* Do not add captions, promotional text or watermarks.

IMPORTANT WORKFLOW:
Generate only ONE image at a time. After completing each scene, wait for my instruction to generate the next one.
The final result should look like my actual vehicle has entered the GTA San Andreas universe!`,
    steps: [
      { title: "Generate the images", text: "Open ChatGPT or Gemini, upload 2–3 clear photos of your vehicle and paste the prompt. Say \"next\" after each scene until you have them all." },
      { title: "Open Instagram Edits", text: "Start a new project in the Edits app by Instagram and import all the images." },
      { title: "Place them one by one", text: "Arrange the scenes in story order — petrol pump first, hero shot last. About 1–2 seconds per image." },
      { title: "Add music & post", text: "Pick a trending track, sync the cuts to the beat, export and post. Done bro — that simple." },
    ],
    faq: [
      { q: "Is this GTA San Andreas prompt free?", a: "Yes. Copy it, customize it and use it as many times as you like." },
      { q: "Which AI tool should I use?", a: "Any AI tool that accepts photo uploads and generates images. ChatGPT and Gemini are the easiest. Results vary between tools, so if one misses details of your vehicle, try the other." },
      { q: "Does it work for cars and scooters?", a: "Yes. Pick your vehicle type in \"Customize your prompt\" and the whole prompt updates." },
      { q: "Can I make vertical images for Instagram Reels?", a: "Yes. Set Image shape to 9:16 vertical before copying." },
      { q: "Why generate one image at a time?", a: "Quality is noticeably better, and you can ask the AI to redo any single scene that misses without starting over." },
      { q: "Is this affiliated with Rockstar Games?", a: "No. It is a fan-made, game-inspired prompt and is not affiliated with or endorsed by Rockstar Games or Take-Two Interactive." },
    ],
  },
];

/* ---------------------------------------------------------------------
   SHOP — future products. status: "soon" shows "Coming soon".
   When a product is ready: status: "live", price: "₹499", link: "https://..."
   --------------------------------------------------------------------- */
export const PRODUCTS = [
  { icon: "▦", title: "Prompt Packs",   text: "Curated bundles of tested prompts by theme — game worlds, cinematic rides, poster art.", status: "soon", price: "", link: "" },
  { icon: "▶", title: "Reel Kits",      text: "Prompts + scene order + music cues + edit guide. Everything to ship a reel in one sitting.", status: "soon", price: "", link: "" },
  { icon: "✳", title: "Claude Skills",  text: "Ready-to-install Claude skills that write your hooks, captions and content plans for you.", status: "soon", price: "", link: "" },
  { icon: "✦", title: "Custom Prompts", text: "A prompt built around your bike, brand or idea — tested before it reaches you.", status: "soon", price: "", link: "" },
];

/* ---------------------------------------------------------------------
   HOW IT WORKS (home page) — general flow for any prompt
   --------------------------------------------------------------------- */
export const STEPS = [
  { title: "Pick a prompt", text: "Browse the library and open the one that fits your idea. Every prompt comes with real results.", tag: "Library" },
  { title: "Customize & generate", text: "Fill in your details, copy the prompt into ChatGPT, Gemini or the tool listed, and upload your photos if it asks.", tag: "AI tool" },
  { title: "Edit", text: "Drop the results into Instagram Edits, arrange them, and sync to music.", tag: "Edits app" },
  { title: "Post & tag", text: "Share it and tag @crawlwithindrajit — the best ones get featured.", tag: "Publish" },
];

/* ---------------------------------------------------------------------
   FACTS & TIPS — type: "ai", "bike" or "tip"
   --------------------------------------------------------------------- */
export const FACTS = [
  { type: "tip",  text: "Upload photos from different angles — side, front three-quarter and rear. The more the AI sees, the more accurately it keeps your vehicle's details." },
  { type: "tip",  text: "Generate one image at a time instead of everything at once. Quality goes up, and you can redo any single scene that misses." },
  { type: "ai",   text: "AI image tools can drift on small details like logos and number plates. If something changes, ask it to \"keep the vehicle exactly like my photos\" and regenerate." },
  { type: "ai",   text: "Most AI video models generate short clips of around 5–10 seconds. Full reels are several clips or images stitched together in an editor." },
  { type: "bike", text: "The first petrol-powered motorcycle, the Daimler Reitwagen, was built in Germany in 1885 — with a wooden frame." },
  { type: "tip",  text: "Sync image changes to the beat drops of your song. Beat-matched cuts make a simple slideshow feel like a proper edit." },
];

