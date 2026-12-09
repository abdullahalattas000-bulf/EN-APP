// A2 listening scripts (original). Format: see parse.ts.
export default `
=== l-a2-booking-table | Booking a Table | حجز طاولة | daily | A=Restaurant, B=Waleed
A: Good afternoon, Olive Tree Restaurant. How can I help you?
B: Hi. I'd like to book a table for this evening, please.
A: Of course. For how many people?
B: For six people. It's my father's birthday.
A: Lovely. What time would you like?
B: Is eight o'clock possible?
A: I'm sorry, we're full at eight. We have a table at eight thirty.
B: That's fine. Can we have a table outside?
A: Yes, no problem. Can I have your name and number?
B: Waleed. My number is zero five five, nine eight seven, six five four three.
# book: أحجز; possible: ممكن; full: مليان; outside: برا; lovely: حلو
? Why is Waleed booking a table? | For his father's birthday | For a business meeting | For his wedding | For his friend's party
? What time is the booking? | 8:30 | 8:00 | 7:30 | 9:00
? Where do they want to sit? | Outside | Inside | Near the kitchen | Upstairs

=== l-a2-holiday-plans | Holiday Plans | خطط الإجازة | travel | A=Sultan, B=Nawaf
A: Are you going anywhere in the summer holiday, Nawaf?
B: Yes, we're going to Turkey for two weeks.
A: Nice! Where in Turkey?
B: First Istanbul, and then the Black Sea coast. My wife wants to see the green mountains.
A: Sounds great. Are you going to drive or fly?
B: We're flying to Istanbul and then renting a car.
A: Have you been to Turkey before?
B: Yes, once, ten years ago. But my children haven't been.
# anywhere: أي مكان; coast: ساحل; mountains: جبال; renting: نستأجر; before: قبل; once: مرة وحدة
? How long is Nawaf going to Turkey for? | Two weeks | One week | Ten days | A month
? How are they travelling inside Turkey? | By rented car | By train | By bus | By plane
? When did Nawaf visit Turkey before? | Ten years ago | Last year | Two years ago | Never

=== l-a2-flat-viewing | Looking at a Flat | معاينة شقة | daily | A=Agent, B=Lama
A: So this is the living room. As you can see, it's very bright.
B: Yes, it's lovely. How many bedrooms are there?
A: There are two bedrooms and a small study.
B: Is the kitchen new?
A: Yes, they changed it last year. It has a dishwasher too.
B: How much is the rent?
A: It's forty thousand riyals a year. Electricity is extra.
B: Is there parking?
A: Yes, one parking space under the building.
B: OK, I like it. Can I think about it until tomorrow?
# bright: منوّر; study: مكتب; dishwasher: غسالة صحون; rent: إيجار; electricity: كهرباء; extra: إضافي; parking: موقف
? How many bedrooms are there? | Two | Three | One | Four
? How much is the rent? | 40,000 riyals a year | 4,000 riyals a month | 14,000 riyals a year | 40,000 riyals a month
? What does Lama want to do? | Think about it until tomorrow | Sign today | See another flat | Call her father

=== l-a2-sick-day | Calling In Sick | الاتصال للاعتذار بسبب المرض | work | A=Manager, B=Haya
A: Hello, Haya. Is everything OK?
B: Hi, Mr. Adel. I'm sorry, but I can't come to work today. I'm sick.
A: Oh no. What's wrong?
B: I've got a fever and a sore throat. I didn't sleep last night.
A: That sounds bad. Have you seen a doctor?
B: I'm going to the clinic at eleven.
A: OK. Please send me the doctor's note later. And don't worry about the meeting. Noura can do your presentation.
B: Thank you so much. I hope I'll be back tomorrow.
# fever: حرارة; sore throat: التهاب حلق; doctor's note: تقرير طبي; presentation: عرض تقديمي; hope: أتمنى
? What is wrong with Haya? | A fever and a sore throat | A broken leg | A headache | A stomach ache
? What time is she going to the clinic? | Eleven | Ten | Twelve | Nine
? Who will do Haya's presentation? | Noura | Mr. Adel | Haya | Nobody

=== l-a2-train-station | At the Train Station | في محطة القطار | travel | A=Clerk, B=Traveller
A: Good morning. Where are you travelling to?
B: To Madinah, please. What time is the next train?
A: The next one is at ten fifteen. It arrives at twelve thirty.
B: How much is a ticket?
A: Economy is one hundred and fifty riyals. Business class is two hundred and fifty.
B: Economy, please. One way.
A: Would you like a window seat?
B: Yes, please.
A: Here's your ticket. The train leaves from platform three.
# next: الجاي; arrives: يوصل; ticket: تذكرة; economy: درجة سياحية; one way: ذهاب فقط; window seat: كرسي جنب الشباك; platform: رصيف
? What time does the train arrive in Madinah? | 12:30 | 10:15 | 12:15 | 1:30
? What kind of ticket does the traveller buy? | Economy, one way | Business, return | Economy, return | Business, one way
? Which platform does the train leave from? | Three | Thirteen | Two | One

=== l-a2-radio-traffic | Traffic News | أخبار الطرق | daily
Good morning, here's the traffic news.
There's heavy traffic on King Fahd Road because of an accident near the Kingdom Tower. Police are there now, so please use another road if you can.
The Northern Ring Road is moving well this morning.
Also, remember that Prince Sultan Street is closed this weekend for road work.
And the weather: it's going to be very windy this afternoon, so drive carefully. Have a safe trip!
# heavy traffic: زحمة قوية; accident: حادث; police: شرطة; moving well: ماشي بشكل جيد; closed: مقفل; road work: صيانة طريق; windy: فيه رياح
? Why is there heavy traffic on King Fahd Road? | There's an accident | There's road work | It's raining | It's closed
? Which road is closed this weekend? | Prince Sultan Street | King Fahd Road | The Northern Ring Road | Olaya Street
? What will the weather be like this afternoon? | Very windy | Rainy | Very hot | Foggy

=== l-a2-gift-ideas | A Present for Mum | هدية للوالدة | daily | A=Abeer, B=Asma
A: Asma, Mother's Day is next week. What shall we buy for Mum?
B: How about some perfume? She loves perfume.
A: We gave her perfume last year. Let's get something different.
B: What about a cooking class? She always says she wants to learn Italian food.
A: That's a great idea! How much is it?
B: I saw one online. It's three hundred riyals for four lessons.
A: Perfect. We can pay half each.
B: OK, I'll book it tonight.
# perfume: عطر; different: مختلف; cooking class: دورة طبخ; lessons: دروس; half each: النص على كل وحدة; book: أحجز
? Why don't they buy perfume? | They gave perfume last year | It's too expensive | Mum doesn't like it | The shop is closed
? What do they decide to buy? | A cooking class | A bag | Flowers | A dinner
? How will they pay? | Half each | Abeer pays all | Asma pays all | Their father pays

=== l-a2-gym-membership | Joining a Gym | الاشتراك في النادي | health | A=Receptionist, B=Majid
A: Hi there. Are you interested in joining the gym?
B: Yes. How much is the membership?
A: It's three hundred riyals a month, or two thousand eight hundred for a year.
B: What's included?
A: You can use all the machines and the swimming pool. Classes are extra.
B: What time do you open?
A: We're open from five in the morning until midnight.
B: That's great. I usually train before work. I'll take the yearly membership.
# interested: مهتم; membership: اشتراك; included: يشمل; machines: أجهزة; extra: إضافي; train: أتمرن; yearly: سنوي
? How much is a monthly membership? | 300 riyals | 2,800 riyals | 200 riyals | 3,000 riyals
? What costs extra? | Classes | The swimming pool | The machines | The lockers
? When does Majid usually train? | Before work | After work | At lunchtime | At night

=== l-a2-museum-guide | A Museum Tour | جولة في المتحف | culture
Welcome to the city museum. My name is Rashed, and I'll be your guide today.
The tour takes about forty-five minutes. We'll start in the history hall on the ground floor, where you can see old coins, jewellery and pottery.
Then we'll go upstairs to the photography room, which has pictures of the city from a hundred years ago.
Please don't touch the objects, and photos without flash are allowed.
At the end of the tour, there's a gift shop and a small café near the exit. Let's begin!
# guide: مرشد; hall: قاعة; ground floor: الدور الأرضي; coins: عملات; jewellery: مجوهرات; pottery: فخار; touch: تلمسون; flash: فلاش; exit: المخرج
? How long is the tour? | About 45 minutes | About 15 minutes | About two hours | About an hour
? What is in the photography room? | Pictures of the city from 100 years ago | Modern art | Old coins | Jewellery
? What are visitors allowed to do? | Take photos without flash | Touch the objects | Eat in the halls | Use flash

=== l-a2-lost-luggage | Lost Luggage | عفش ضايع | travel | A=Airline agent, B=Mr. Al-Qahtani
A: Good evening. How can I help you?
B: My suitcase didn't arrive. I was on the flight from London.
A: I'm sorry to hear that. Can I see your baggage tag?
B: Here it is.
A: Thank you. Can you describe the suitcase?
B: It's large, dark grey, with a yellow ribbon on the handle.
A: OK. It looks like it's still in London. It'll arrive on tomorrow morning's flight.
B: Can you send it to my hotel?
A: Yes, of course. Please write the hotel address here.
# suitcase: شنطة سفر; baggage tag: ملصق العفش; describe: توصف; ribbon: شريطة; handle: يد الشنطة; address: عنوان
? Where did Mr. Al-Qahtani fly from? | London | Paris | Dubai | Cairo
? What is special about his suitcase? | A yellow ribbon on the handle | It's red | It has his name on it | It's very small
? When will the suitcase arrive? | Tomorrow morning | Tonight | Next week | In two days

=== l-a2-tech-support | My Laptop Is Slow | جهازي بطيء | tech | A=Technician, B=Ruba
A: IT support, this is Sam. How can I help?
B: Hi Sam. My laptop is very slow today. It takes ten minutes to open my emails.
A: OK. When did you last restart it?
B: Hmm, I think last week.
A: That might be the problem. Please save your work and restart it now.
B: OK, it's restarting... Yes, it's much faster now!
A: Great. Try to restart it every few days. And close programs you're not using.
B: Thank you, Sam. That was easy!
# support: دعم; slow: بطيء; restart: إعادة تشغيل; save: احفظي; faster: أسرع; programs: برامج
? What is Ruba's problem? | Her laptop is slow | Her phone is broken | She can't print | She forgot her password
? When did Ruba last restart her laptop? | Last week | Yesterday | This morning | Never
? What does Sam tell her to do? | Restart it every few days | Buy a new laptop | Delete her emails | Call again tomorrow

=== l-a2-recipe | How to Make Shakshuka | طريقة عمل الشكشوكة | daily
Today I'm going to show you how to make shakshuka. It's a quick and healthy breakfast.
First, cut one onion and two tomatoes into small pieces.
Heat some olive oil in a pan and cook the onion for three minutes.
Then add the tomatoes, a little salt, black pepper and cumin. Cook for about ten minutes.
Now make four small holes in the sauce and break an egg into each one.
Cover the pan and cook for five more minutes. Serve it hot with fresh bread. Delicious!
# quick: سريع; healthy: صحي; onion: بصل; pieces: قطع; heat: سخّن; pan: مقلاة; cumin: كمون; holes: حفر; cover: غطّ; serve: قدّم
? How many eggs do you need? | Four | Two | Three | Six
? How long do you cook the tomatoes? | About ten minutes | Three minutes | Five minutes | Twenty minutes
? What do you serve it with? | Fresh bread | Rice | Salad | Pasta

=== l-a2-new-neighbours | Meeting the Neighbours | التعرف على الجيران | daily | A=Nora, B=Emily
A: Hello! You must be our new neighbour. I'm Nora, from flat five.
B: Hi Nora, I'm Emily. We moved in on Saturday.
A: Welcome! Where did you move from?
B: From Manchester, in England. My husband works at the university here.
A: How do you like Riyadh so far?
B: I love it, but it's very hot! I'm still looking for good places to shop.
A: There's a great market near here. I can show you on Thursday, if you like.
B: That would be wonderful. Thank you!
# neighbour: جارة; moved in: سكنّا; so far: لحد الحين; looking for: أدوّر على; show: أوريك; wonderful: رائع
? When did Emily move in? | On Saturday | Last month | Yesterday | On Thursday
? Why did Emily's family come to Riyadh? | Her husband works at the university | For a holiday | Emily is a student | Her children go to school here
? What will Nora do on Thursday? | Show Emily a market | Visit Manchester | Cook dinner | Go to the university

=== l-a2-voicemail-dentist | A Message from the Dentist | رسالة من عيادة الأسنان | health
Hello, this is a message for Mr. Fahd Al-Otaibi from Bright Smile Dental Clinic.
We'd like to remind you about your appointment next Monday at three p.m. with Dr. Sarah.
Please arrive ten minutes early to fill in a form.
If you need to change your appointment, please call us on nine two zero, zero zero one, two three four, before Sunday.
Thank you, and see you on Monday.
# remind: نذكّرك; appointment: موعد; early: بدري; fill in: تعبي; form: نموذج; change: تغيّر
? When is the appointment? | Next Monday at 3 p.m. | Next Sunday at 3 p.m. | Next Monday at 1 p.m. | Today at 3 p.m.
? Why should Mr. Al-Otaibi arrive early? | To fill in a form | To pay | To see the doctor first | To park his car
? When must he call to change the appointment? | Before Sunday | Before Monday | After Monday | Today

=== l-a2-weekend-camping | Planning a Camping Trip | التخطيط لكشتة | travel | A=Hamad, B=Saud
A: Saud, are you coming camping with us next weekend?
B: Maybe. Where are you going?
A: To the red sand dunes, about two hours from the city.
B: What do I need to bring?
A: A sleeping bag and warm clothes. It gets very cold at night.
B: What about food?
A: Don't worry, Fahad is bringing meat and we'll cook it on the fire. Just bring some drinks.
B: OK, count me in!
# camping: كشتة / تخييم; sand dunes: نفود; sleeping bag: كيس نوم; warm: دافية; count me in: احسبني معكم
? How far are the sand dunes from the city? | About two hours | About one hour | Thirty minutes | Four hours
? Why does Saud need warm clothes? | It's very cold at night | It's windy | It's raining | They will swim
? What should Saud bring? | Drinks | Meat | A tent | The fire

=== l-a2-school-trip | A School Trip | رحلة مدرسية | culture
Good morning, students. I have some news about our school trip.
Next Wednesday, we're going to visit the science centre. The bus will leave school at eight o'clock, so please don't be late.
Bring a packed lunch and a bottle of water. You don't need any money because the tickets are free.
Please ask your parents to sign the form and bring it back by Monday.
We'll come back to school at two thirty. I'm sure you'll enjoy it!
# news: أخبار; science centre: مركز العلوم; leave: يطلع; late: متأخرين; packed lunch: غداء معك; sign: يوقّعون; form: ورقة
? Where are the students going? | The science centre | The zoo | A museum | A park
? What don't students need to bring? | Money | A packed lunch | Water | The signed form
? When must the form come back? | By Monday | By Wednesday | By Friday | Today

=== l-a2-phone-contract | A New Phone Plan | باقة جوال جديدة | tech | A=Salesperson, B=Badr
A: Good evening. How can I help you?
B: I'd like a new phone plan. My current one is too expensive.
A: How much data do you usually use?
B: About twenty gigabytes a month. I watch a lot of videos.
A: Then I recommend this plan. It has thirty gigabytes and unlimited calls for one hundred and fifteen riyals a month.
B: And my old plan was one hundred and sixty! Is there a contract?
A: Yes, it's for twelve months.
B: OK, I'll take it.
# plan: باقة; current: الحالية; data: بيانات / نت; recommend: أنصح; unlimited: بلا حدود; contract: عقد
? Why does Badr want a new plan? | His current plan is too expensive | He has a new phone | He needs more calls | He is moving house
? How much is the new plan? | 115 riyals a month | 160 riyals a month | 30 riyals a month | 150 riyals a month
? How long is the contract? | Twelve months | Six months | Two years | One month

=== l-a2-favourite-series | A Good Series | مسلسل حلو | daily | A=Dana, B=Shahad
A: Have you seen any good series recently, Shahad?
B: Yes! I'm watching a Korean drama. It's about a doctor in a small village.
A: Is it sad?
B: A little, but it's also very funny. I've watched eight episodes already.
A: How many episodes are there?
B: Sixteen. I watch two every evening.
A: I think I'll start it tonight. What's it called?
B: I'll send you the name on WhatsApp.
# series: مسلسل; recently: مؤخرًا; drama: دراما; village: قرية; sad: حزين; episodes: حلقات; already: خلاص
? What is the series about? | A doctor in a small village | A teacher in a big city | A family in London | A police officer
? How many episodes are there? | Sixteen | Eight | Twelve | Twenty
? How will Shahad send the name? | On WhatsApp | By email | By phone call | She won't send it

=== l-a2-clothes-return | Returning a Shirt | إرجاع قميص | daily | A=Assistant, B=Mansour
A: Hi. Can I help you?
B: Yes. I bought this shirt yesterday, but it's too small.
A: Do you have the receipt?
B: Yes, here it is.
A: Would you like a bigger size or your money back?
B: A bigger size, please. Do you have it in large?
A: Let me check... Yes, here you are. Would you like to try it on?
B: Yes, please. Where are the changing rooms?
A: Just over there, on the left.
# bought: اشتريت; too small: صغير مرة; receipt: فاتورة; money back: ترجيع الفلوس; check: أشيك; try on: تجربه; changing rooms: غرف القياس
? What is the problem with the shirt? | It's too small | It's dirty | It's the wrong colour | It's too big
? What does Mansour want? | A bigger size | His money back | A different shirt | A discount
? Where are the changing rooms? | Over there, on the left | Upstairs | Near the door | On the right

=== l-a2-saving-energy | Saving Electricity | توفير الكهرباء | daily
In summer, our electricity bills can be very high. Here are some simple ways to save energy at home.
First, set your air conditioner to twenty-four degrees, not eighteen. You'll still feel cool, and it uses much less electricity.
Second, turn off lights and TVs when you leave a room.
Third, close curtains during the day to keep the sun out.
Finally, when you buy new machines, look for ones with a good energy label. They cost more, but you'll save money in the end.
# bills: فواتير; save: توفّر; energy: طاقة; set: تضبط; turn off: تطفي; curtains: ستاير; label: ملصق; in the end: في النهاية
? What temperature should you set your air conditioner to? | 24 degrees | 18 degrees | 20 degrees | 28 degrees
? Why should you close curtains during the day? | To keep the sun out | To sleep better | To keep the room dark for TV | To stop dust
? What is true about machines with a good energy label? | They cost more but save money later | They are cheaper | They are smaller | They use more energy

=== l-a2-coffee-shop-job | A Job at a Café | وظيفة في كوفي | work | A=Owner, B=Talal
A: So, Talal, have you worked in a café before?
B: Yes, I worked in a coffee shop for one year when I was at university.
A: Can you make different kinds of coffee?
B: Yes, I can make lattes, cappuccinos and Arabic coffee.
A: Great. The job is from six in the morning until two in the afternoon. Is that OK?
B: Yes, that's fine. I'm an early person.
A: The pay is four thousand five hundred riyals a month. Can you start next week?
B: Yes, I can. Thank you very much!
# before: قبل; kinds: أنواع; early person: يصحى بدري; pay: راتب; start: تبدأ
? How long did Talal work in a coffee shop before? | One year | Two years | Six months | He never did
? What are the working hours? | 6 a.m. to 2 p.m. | 2 p.m. to 10 p.m. | 8 a.m. to 4 p.m. | 6 p.m. to midnight
? When can Talal start? | Next week | Tomorrow | Next month | Today

=== l-a2-car-repair | At the Garage | في الورشة | daily | A=Mechanic, B=Abdullah
A: Hello. What's the problem with your car?
B: It makes a strange noise when I stop.
A: That's probably the brakes. Let me look... Yes, you need new brake pads.
B: How much will it cost?
A: About six hundred riyals, with the work.
B: How long will it take?
A: About two hours. You can wait in the café across the street.
B: OK. Can you also check the oil?
A: Sure, no problem.
# strange: غريب; noise: صوت; brakes: فرامل; brake pads: فحمات; cost: يكلف; across the street: قبال الشارع; oil: زيت
? What is wrong with the car? | It needs new brake pads | It needs new tyres | The engine is broken | The battery is dead
? How much will the repair cost? | About 600 riyals | About 200 riyals | About 1,600 riyals | About 60 riyals
? What else does Abdullah ask the mechanic to do? | Check the oil | Wash the car | Change the tyres | Fix the radio

=== l-a2-learning-english | Why I'm Learning English | ليش أتعلم إنقليزي | culture
Hi, I'm Mariam. I'm twenty-eight and I work in a hospital in Dammam.
I'm learning English because many of the doctors in my hospital are from other countries, and we speak English at work.
Also, I want to do a master's degree in Australia in two years.
I study every evening for thirty minutes. I use an app, and I watch English videos with subtitles.
The hardest thing for me is speaking, because I get nervous. But I'm getting better!
# hospital: مستشفى; countries: دول; master's degree: ماجستير; subtitles: ترجمة مكتوبة; hardest: أصعب; nervous: متوترة; better: أحسن
? Why does Mariam speak English at work? | Many doctors are from other countries | Her manager is British | She works in a hotel | Her patients are tourists
? Where does she want to study? | Australia | Canada | England | America
? What is the hardest thing for her? | Speaking | Reading | Writing | Listening

=== l-a2-birthday-party | Planning a Surprise Party | التخطيط لحفلة مفاجأة | daily | A=Layla, B=Joud
A: Joud, Nouf's birthday is on Saturday. Let's have a surprise party for her!
B: Great idea! Where can we have it?
A: At my house. My parents are travelling this weekend.
B: Who should we invite?
A: Just close friends, maybe ten people.
B: I can make a cake. Nouf loves strawberry.
A: Perfect. And I'll buy balloons and decorations. Remember, don't tell Nouf anything!
B: Don't worry, I won't!
# surprise: مفاجأة; invite: نعزم; close friends: صديقات مقربين; strawberry: فراولة; balloons: بالونات; decorations: زينة
? Where will the party be? | At Layla's house | At Joud's house | At a restaurant | At Nouf's house
? How many people will they invite? | About ten | About twenty | Five | Fifteen
? What will Joud make? | A strawberry cake | A chocolate cake | Sandwiches | Juice

=== l-a2-hotel-complaint | A Noisy Room | غرفة فيها إزعاج | travel | A=Receptionist, B=Guest
A: Good evening, reception.
B: Hi, this is room two one five. I'm sorry, but my room is very noisy.
A: Oh, I'm sorry. What's the noise?
B: There's music from the restaurant downstairs. I can't sleep.
A: The restaurant closes at eleven. But I can move you to a quieter room on the seventh floor.
B: Yes, please. That would be great.
A: Someone will bring you a new key in five minutes.
B: Thank you very much.
# noisy: فيه إزعاج; downstairs: تحت; closes: يقفل; quieter: أهدأ; key: مفتاح
? What is the problem? | Music from the restaurant | The air conditioner is broken | The TV doesn't work | The room is dirty
? Where is the new room? | On the seventh floor | On the second floor | Next to the restaurant | On the fifth floor
? When will the guest get the new key? | In five minutes | At eleven | Tomorrow | In an hour

=== l-a2-sports-news | Sports News | أخبار الرياضة | culture
And now the sports news.
Last night, Al-Ittihad played Al-Nassr in Jeddah. The match was very exciting, and it finished two-two.
Al-Ittihad scored first, but Al-Nassr came back in the second half.
In tennis, the young Saudi player Hamza won his first international tournament in Egypt yesterday.
And finally, the city marathon is next Friday. More than ten thousand runners are going to take part. The roads in the city centre will be closed from six until eleven.
# match: مباراة; exciting: حماسية; scored: سجّل; second half: الشوط الثاني; tournament: بطولة; take part: يشاركون; city centre: وسط البلد
? What was the score of the football match? | 2–2 | 2–1 | 1–1 | 3–2
? Where did Hamza win his tournament? | In Egypt | In Saudi Arabia | In Spain | In Dubai
? How many runners will take part in the marathon? | More than ten thousand | About one thousand | Exactly two thousand | Fewer than five hundred

=== l-a2-library-books | Returning Books Late | إرجاع الكتب متأخر | culture | A=Librarian, B=Student
A: Hello. Are you returning these books?
B: Yes. I'm sorry, they're a few days late.
A: Let me see. They were due on Tuesday, so they're four days late.
B: Do I have to pay?
A: Yes, it's one riyal per day for each book. You have two books, so that's eight riyals.
B: OK, here you are. Can I borrow this book about history?
A: Of course. Please bring it back by the fifteenth.
B: I will. Thank you!
# returning: ترجّع; late: متأخرة; due: موعد الإرجاع; per day: لكل يوم; borrow: أستعير; bring back: ترجّع
? How many days late are the books? | Four | Two | Eight | Fifteen
? How much does the student pay? | Eight riyals | Four riyals | Two riyals | One riyal
? What kind of book does the student borrow? | A history book | A science book | A novel | A cookbook

=== l-a2-health-tips | A Healthy Morning | صباح صحي | health
Do you feel tired in the morning? Here are three easy tips to start your day well.
First, drink a big glass of water as soon as you wake up. Your body needs water after a long night.
Second, go outside for ten minutes. Morning sunlight helps your body wake up and can help you sleep better at night.
Third, eat a good breakfast, for example eggs or oats with fruit. Try not to eat sweets in the morning.
Try these tips for one week, and you'll feel the difference!
# tips: نصائح; as soon as: أول ما; sunlight: ضوء الشمس; oats: شوفان; sweets: حلويات; difference: الفرق
? What should you drink when you wake up? | A big glass of water | Coffee | Juice | Tea
? How long should you go outside? | Ten minutes | One hour | Thirty minutes | Five minutes
? What should you try not to eat in the morning? | Sweets | Eggs | Oats | Fruit

=== l-a2-volunteer-call | Volunteering at the Food Bank | التطوع في بنك الطعام | culture | A=Coordinator, B=Reem
A: Hello, Food Bank. This is Ahmed speaking.
B: Hi, my name is Reem. I'd like to volunteer.
A: That's wonderful, Reem. Have you volunteered before?
B: No, this is my first time.
A: No problem. We need help on Saturdays from nine to one. You'll sort food and pack boxes.
B: That sounds good. Do I need to bring anything?
A: Just comfortable clothes and closed shoes. We'll give you gloves.
B: Great. See you on Saturday!
# volunteer: أتطوع; wonderful: رائع; sort: ترتيب; pack: تعبئة; comfortable: مريحة; closed shoes: جزمة مقفلة; gloves: قفازات
? When does the food bank need help? | Saturdays, 9 to 1 | Fridays, 9 to 1 | Saturdays, 1 to 9 | Every day
? What will Reem do? | Sort food and pack boxes | Cook meals | Drive a truck | Answer the phone
? What will the food bank give her? | Gloves | Shoes | Lunch | Money
`;
