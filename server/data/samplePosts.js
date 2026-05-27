// sample posts that look like real social media posts about passports
// some are frustrated, some informative, some are questions

const samplePosts = [
  {
    title: "Passport renewal taking forever",
    content: "Applied for passport renewal 3 weeks ago at the PSK in Delhi. Status still shows 'Under Process'. Anyone else facing this delay? This is ridiculous honestly.",
    platform: "Reddit",
    author: "frustrated_traveler",
    region: "Delhi",
    language: "en"
  },
  {
    title: "Tatkal passport experience",
    content: "Got my tatkal passport in just 3 days! The process was smooth at Mumbai PSK. Make sure you carry all original documents. The staff was helpful. Total cost was around 3500 including the tatkal fee.",
    platform: "Reddit",
    author: "quick_passport_guy",
    region: "Mumbai",
    language: "en"
  },
  {
    title: "Police verification not done yet",
    content: "It's been 45 days since I applied for fresh passport and police verification is still pending. Called the local police station and they said they'll come 'soon'. What does soon even mean? Anyone know how to speed this up?",
    platform: "Twitter",
    author: "@passportwoes",
    region: "Bangalore",
    language: "en"
  },
  {
    title: "Passport appointment slots unavailable",
    content: "Been trying to book an appointment at Pune PSK for the past week. All slots are full for the next 2 months! How are people getting appointments? Is there some trick I'm missing?",
    platform: "Twitter",
    author: "@pune_citizen",
    region: "Pune",
    language: "en"
  },
  {
    title: "How to apply for passport first time",
    content: "I'm 18 and want to apply for my first passport. What documents do I need? Do I need my parents to come with me? Also is the process fully online now or do I still need to visit PSK? Any tips would be helpful.",
    platform: "Reddit",
    author: "newbie_applicant",
    region: "Chennai",
    language: "en"
  },
  {
    title: "Passport scam alert!!",
    content: "WARNING: Someone called me saying they are from passport office and asked for my Aadhaar number and OTP to 'verify my application'. This is a SCAM! The passport office NEVER calls you asking for OTP. Please be careful everyone.",
    platform: "Twitter",
    author: "@safety_first_india",
    region: "Hyderabad",
    language: "en"
  },
  {
    title: "Best way to get passport quickly",
    content: "If you need a passport urgently, apply under tatkal scheme. Go to passport seva kendra with all documents. I got mine in 1 week. The key is having all your documents ready - address proof, identity proof, and birth certificate.",
    platform: "YouTube",
    author: "Travel Tips India",
    region: "Delhi",
    language: "en"
  },
  {
    title: "Passport office staff was so rude",
    content: "Went to the passport office in Kolkata today. The staff at counter 4 was incredibly rude. They sent me back 3 times for minor things they could have told me at once. Wasted my entire day. Very disappointed with the service.",
    platform: "Instagram",
    author: "kolkata_diaries",
    region: "Kolkata",
    language: "en"
  },
  {
    title: "Documents needed for minor passport",
    content: "For anyone applying for their child's passport: you need birth certificate, both parents' passports (or at least one), school ID if above 5 years, and 3 recent passport size photos. Both parents should be present at PSK.",
    platform: "LinkedIn",
    author: "Rajesh Kumar",
    region: "Jaipur",
    language: "en"
  },
  {
    title: "Visa rejected because of passport issue",
    content: "My US visa got rejected because my passport had less than 6 months validity. Nobody told me about this rule! Now I have to renew passport first and reapply for visa. Lost the visa fee. Always check your passport expiry before applying for any visa!",
    platform: "Reddit",
    author: "visa_nightmare",
    region: "Mumbai",
    language: "en"
  },
  {
    title: "Passport renewal online process 2024",
    content: "Step by step guide for online passport renewal: 1) Go to passportindia.gov.in 2) Login or register 3) Click on fresh/reissue 4) Fill the form 5) Pay fee online 6) Book appointment 7) Visit PSK on appointment date. Simple!",
    platform: "YouTube",
    author: "GovDocs Helper",
    region: "National",
    language: "en"
  },
  {
    title: "Passport address change after marriage",
    content: "After getting married I need to change my surname and address on passport. What's the process? Do I need to apply for a new passport or can they just update the existing one? Also need to update my spouse name. Thanks in advance!",
    platform: "Reddit",
    author: "newly_married_2024",
    region: "Lucknow",
    language: "en"
  },
  {
    title: "Got passport in 7 days flat",
    content: "Applied for reissue on Monday, got the passport delivered by next Monday. Incredible turnaround time! Chennai PSK is really efficient. All my documents were in order which probably helped. Don't stress guys the system works.",
    platform: "Twitter",
    author: "@happy_traveler",
    region: "Chennai",
    language: "en"
  },
  {
    title: "Passport agents are waste of money",
    content: "Don't go through any agent or tout for passport. The online process is so simple now. I did everything myself - form filling, appointment booking, document submission. Saved 5000 rupees that agents would have charged. DIY is the way to go.",
    platform: "Reddit",
    author: "smart_applicant",
    region: "Ahmedabad",
    language: "en"
  },
  {
    title: "ECR vs ECNR passport difference",
    content: "Many people don't know the difference between ECR and ECNR passport. ECR means Emigration Check Required - you need clearance before traveling to certain countries for work. If you're a graduate, you automatically get ECNR. Check page 2 of your passport.",
    platform: "LinkedIn",
    author: "Priya Sharma",
    region: "National",
    language: "en"
  },
  {
    title: "Lost my passport abroad what to do",
    content: "I lost my passport in Thailand during vacation. Went to Indian embassy in Bangkok. They issued an Emergency Certificate within 2 days. Had to file a police report first. Carry photocopies of your passport when traveling abroad always!",
    platform: "Reddit",
    author: "lost_in_bangkok",
    region: "International",
    language: "en"
  },
  {
    title: "Passport photo rejected 3 times",
    content: "The passport office keeps rejecting my photo. First time ears weren't visible, second time background wasn't white enough, third time face was too small. Just go to a professional passport photo studio near PSK. Don't try taking it at home.",
    platform: "Twitter",
    author: "@photo_problems",
    region: "Pune",
    language: "en"
  },
  {
    title: "Government announces new passport rules 2024",
    content: "Big update: Government has announced that Aadhaar card can now be used as both address and identity proof for passport applications. This simplifies the process significantly. Also, police verification will now be done digitally in most cases.",
    platform: "LinkedIn",
    author: "NewsDaily India",
    region: "National",
    language: "en"
  },
  {
    title: "Passport mela this weekend",
    content: "Passport Seva Kendra is organizing a Passport Mela this Saturday in Chandigarh. No appointment needed! Walk-in service available from 9 AM to 5 PM. Great opportunity for those who can't get regular appointments. Spread the word!",
    platform: "Instagram",
    author: "chandigarh_updates",
    region: "Chandigarh",
    language: "en"
  },
  {
    title: "Damaged passport can I still travel",
    content: "My passport got wet and some pages are slightly damaged. The photo page is fine though. Can I still travel internationally with this? Or do I need to get a new one? My flight is in 2 weeks and I'm panicking.",
    platform: "Reddit",
    author: "worried_flyer",
    region: "Delhi",
    language: "en"
  },
  {
    title: "Passport fee increased again",
    content: "Just checked the passport seva website and normal passport fee is now 1500 for 36 pages. Tatkal is 3500. For 60 pages booklet add 500 extra. These fees keep going up every year. At least the service should improve with higher fees.",
    platform: "Twitter",
    author: "@indian_taxpayer",
    region: "National",
    language: "en"
  },
  {
    title: "Name spelling mistake in passport",
    content: "There's a spelling mistake in my name on the passport. My name is Suresh but they printed Surseh. How do I get this corrected? Is it free to fix their mistake or will I have to pay again? This is so frustrating. Already wasted 2 months.",
    platform: "Reddit",
    author: "typo_victim",
    region: "Hyderabad",
    language: "en"
  },
  {
    title: "Passport application tracking tips",
    content: "Pro tip: You can track your passport application status by sending an SMS. Type STATUS space FILE_NUMBER and send to 9704100100. You can also track on passportindia.gov.in using your file number. Check daily after police verification is done.",
    platform: "YouTube",
    author: "Tech Help India",
    region: "National",
    language: "en"
  },
  {
    title: "NRI passport renewal from USA",
    content: "Renewed my Indian passport at the Indian Consulate in San Francisco. The process took about 4 weeks. You need to book appointment on the VFS Global website. Carry your US visa/green card, old passport, and address proof. Fee is $20 approximately.",
    platform: "Reddit",
    author: "nri_in_california",
    region: "International",
    language: "en"
  },
  {
    title: "Passport color codes explained",
    content: "Did you know Indian passports come in 3 colors? Navy blue is for regular citizens, white is for government officials, and maroon/diplomatic red is for diplomats. The color determines the level of privileges at immigration checkpoints.",
    platform: "Instagram",
    author: "didyouknow_india",
    region: "National",
    language: "en"
  },
  {
    title: "पासपोर्ट के लिए कौन से डॉक्यूमेंट चाहिए",
    content: "पासपोर्ट बनवाने के लिए आधार कार्ड, पैन कार्ड, 10वीं की मार्कशीट, और 3 पासपोर्ट साइज फोटो चाहिए। ऑनलाइन अप्लाई करें passportindia.gov.in पर। बहुत आसान है प्रोसेस।",
    platform: "Twitter",
    author: "@hindi_helper",
    region: "Delhi",
    language: "hi"
  },
  {
    title: "ਪਾਸਪੋਰਟ ਲਈ ਅਪਲਾਈ ਕਿਵੇਂ ਕਰੀਏ",
    content: "ਪਾਸਪੋਰਟ ਲਈ ਆਨਲਾਈਨ ਅਪਲਾਈ ਕਰੋ। ਸਾਰੇ ਡਾਕੂਮੈਂਟ ਤਿਆਰ ਰੱਖੋ। ਪਾਸਪੋਰਟ ਸੇਵਾ ਕੇਂਦਰ ਵਿੱਚ ਅਪੋਇੰਟਮੈਂਟ ਬੁੱਕ ਕਰੋ।",
    platform: "Instagram",
    author: "punjab_info",
    region: "Punjab",
    language: "pa"
  },
  {
    title: "Chip based e-passport coming soon",
    content: "India is planning to roll out electronic passports with embedded chips by end of 2024. The chip will store biometric data including fingerprints and facial features. This will make immigration faster and reduce fraud. Exciting times!",
    platform: "LinkedIn",
    author: "TechPolicy India",
    region: "National",
    language: "en"
  },
  {
    title: "Worst experience at passport office ever",
    content: "Stood in line for 4 hours at Lucknow PSK. When my turn came, they said the system is down and told everyone to come back tomorrow. No apology, no alternative. I had taken a day off work for this. Absolutely pathetic service. Never again.",
    platform: "Twitter",
    author: "@angry_citizen_up",
    region: "Lucknow",
    language: "en"
  },
  {
    title: "How long does police verification take",
    content: "In my experience police verification takes about 2-3 weeks in urban areas and can take up to a month in rural areas. You can call your local police station to check status. Some states have started doing it online which is faster.",
    platform: "Reddit",
    author: "patient_waiter",
    region: "National",
    language: "en"
  },
  {
    title: "Passport application for senior citizens",
    content: "Good news for senior citizens: If you're above 60, you get priority service at PSK. You don't have to wait in long queues. There's a separate counter for seniors. My dad got his passport renewed in just 2 visits. Very smooth process.",
    platform: "LinkedIn",
    author: "Amit Verma",
    region: "Delhi",
    language: "en"
  },
  {
    title: "Passport delivery by Speed Post only",
    content: "FYI your passport is always delivered by India Post Speed Post. You can track it using the speed post tracking number on indiapost.gov.in. Usually takes 2-3 days after dispatch. Make sure someone is home to receive it as they need a signature.",
    platform: "Reddit",
    author: "postal_tracker",
    region: "National",
    language: "en"
  },
  {
    title: "Renouvellement de passeport indien en France",
    content: "J'ai renouvelé mon passeport indien à l'ambassade de Paris. Le processus a pris environ 3 semaines. Il faut prendre rendez-vous sur le site BLS International. Apportez tous les documents originaux et des photocopies.",
    platform: "Reddit",
    author: "indien_paris",
    region: "International",
    language: "fr"
  },
  {
    title: "Passport seva app review",
    content: "Downloaded the mPassport Seva app. It's actually pretty decent for tracking application status and finding nearest PSK. The appointment booking works but the UI could be better. Rating: 3.5/5. Better than going to the website on mobile.",
    platform: "Instagram",
    author: "app_reviewer_22",
    region: "National",
    language: "en"
  },
  {
    title: "Travel advisory for passport holders",
    content: "Indian passport holders can travel visa-free to 57 countries including Maldives, Thailand (on arrival), Sri Lanka, Mauritius, and Bhutan. For most other countries you need to apply for visa in advance. Always check before booking flights!",
    platform: "YouTube",
    author: "Wanderlust India",
    region: "National",
    language: "en"
  },
  {
    title: "Double name issue in passport",
    content: "My passport has both my given name and surname in the surname field, and the given name field shows only my first name. This is causing issues with flight bookings as airlines match passport name exactly. Anyone know how to fix this mess?",
    platform: "Reddit",
    author: "name_confusion",
    region: "Bangalore",
    language: "en"
  },
  {
    title: "Passport expired 5 years ago can I renew",
    content: "My passport expired in 2019 and I never renewed it. Now I need it urgently for a work trip. Can I still renew it or do I have to apply for a completely new one? Will the old passport number change? Need urgent advice please.",
    platform: "Twitter",
    author: "@urgent_passport",
    region: "Chennai",
    language: "en"
  },
  {
    title: "Fake passport agents near PSK exposed",
    content: "The police arrested 3 fake agents operating near Ghaziabad PSK. They were charging 10000-15000 for express passport service which doesn't exist. They would just fill the online form which anyone can do for free. Stay away from touts near PSK!",
    platform: "Twitter",
    author: "@crime_reporter_gzb",
    region: "Delhi",
    language: "en"
  },
  {
    title: "Annexure E for passport what is it",
    content: "If your parents are separated or divorced, you need Annexure E for passport application. It's a declaration that one parent gives consent for the passport. Download the format from the passport website. Needs to be on stamp paper and notarized.",
    platform: "Reddit",
    author: "legal_query_2024",
    region: "National",
    language: "en"
  },
  {
    title: "My passport journey from application to delivery",
    content: "Day 1: Applied online, paid 1500 fee. Day 2: Got appointment for next week. Day 8: Visited PSK, submitted documents, did biometrics. Day 15: Police verification done at home. Day 22: Passport dispatched. Day 24: Received at home. Total time: 24 days!",
    platform: "Instagram",
    author: "passport_journey_2024",
    region: "Mumbai",
    language: "en"
  },
  {
    title: "Tatkaal passport rejected no reason given",
    content: "Applied for tatkal passport, paid extra 2000 fee. Application got rejected after document verification at PSK. They didn't even give me a proper reason. The granting officer just said 'documents not satisfactory'. Which documents?? So vague.",
    platform: "Reddit",
    author: "tatkal_rejected",
    region: "Hyderabad",
    language: "en"
  },
  {
    title: "How many blank pages needed for travel",
    content: "Always make sure your passport has at least 2-3 blank pages before traveling. Many countries require at least 2 blank pages for visa stamps. If you're running low, apply for a re-issue with a 60 page booklet. Learned this the hard way at the airport.",
    platform: "LinkedIn",
    author: "Frequent Flyer Tips",
    region: "National",
    language: "en"
  },
  {
    title: "Online passport form filling mistakes to avoid",
    content: "Common mistakes when filling passport form online: 1) Using nickname instead of legal name 2) Wrong pin code 3) Not matching name with Aadhaar exactly 4) Uploading blurry photo 5) Wrong date of birth format. Double check everything before submitting!",
    platform: "YouTube",
    author: "FormFillHelp",
    region: "National",
    language: "en"
  },
  {
    title: "Passport index ranking India 2024",
    content: "India's passport is ranked 80th in the global passport index. We can access 57 destinations without prior visa. Japan holds the strongest passport with access to 193 destinations. We need to improve our diplomatic relations for better ranking.",
    platform: "LinkedIn",
    author: "GlobalPolicy Analyst",
    region: "National",
    language: "en"
  },
  {
    title: "Baby passport photo tips",
    content: "Getting a passport photo for a baby is so hard lol. We had to lay our baby on a white bedsheet and take the photo from above. The baby kept moving and closing eyes. Took us like 30 attempts. Finally got one usable photo. Parents will relate 😂",
    platform: "Instagram",
    author: "new_parent_struggles",
    region: "Pune",
    language: "en"
  },
  {
    title: "Can I have two passports India",
    content: "Question: Can Indian citizens hold two passports? Answer: Yes but only in special cases like if your current passport is submitted for visa processing and you need to travel urgently. You need to apply with a cover letter explaining the need.",
    platform: "Reddit",
    author: "dual_passport_query",
    region: "National",
    language: "en"
  },
  {
    title: "Passport office AC not working complaint",
    content: "Spent 3 hours at Varanasi PSK in 45 degree heat. The AC was not working and there were at least 200 people inside. Kids were crying, old people were feeling sick. The authorities don't care at all. Basic facilities should be provided!",
    platform: "Twitter",
    author: "@varanasi_local",
    region: "Varanasi",
    language: "en"
  },
  {
    title: "Successfully changed name on passport after marriage",
    content: "Finally changed my surname on passport after marriage. Process: 1) Apply for re-issue on passport website 2) Select reason as 'change in personal particulars' 3) Upload marriage certificate 4) Visit PSK 5) Got new passport in 3 weeks. Hope this helps other brides!",
    platform: "Instagram",
    author: "mrs_new_name",
    region: "Jaipur",
    language: "en"
  },
  {
    title: "Demande de passeport en ligne",
    content: "Le processus de demande de passeport en ligne est très simple maintenant. Visitez le site officiel, remplissez le formulaire, payez les frais et prenez rendez-vous. N'oubliez pas vos documents originaux le jour du rendez-vous.",
    platform: "Reddit",
    author: "french_speaker_in",
    region: "International",
    language: "fr"
  },
  {
    title: "Passport address change without proof",
    content: "Want to change address on passport but I'm living as a tenant and don't have utility bills in my name. What address proof can I use? Will a rent agreement work? Can I use my parents address from another city instead? Need help ASAP.",
    platform: "Reddit",
    author: "tenant_problems",
    region: "Bangalore",
    language: "en"
  },
  {
    title: "bxhskk passport jdjd free money",
    content: "asdkjh jkshdf passport free ksjdhf jksdhfkjh money earn from passport application djfhskjdfh click here djshfkjsd",
    platform: "Twitter",
    author: "bot_account_3847",
    region: "Unknown",
    language: "en"
  }
];

module.exports = samplePosts;