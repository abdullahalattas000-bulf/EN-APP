// A1 listening scripts (original). Format: see parse.ts.
export default `
=== l-a1-hello | Nice to Meet You | تشرفنا | daily | A=Omar, B=Lisa
A: Hello! My name is Omar. What's your name?
B: Hi Omar. I'm Lisa. Nice to meet you.
A: Nice to meet you too. Where are you from, Lisa?
B: I'm from Canada. And you?
A: I'm from Saudi Arabia. I live in Riyadh.
B: Oh, nice! I work in Riyadh now. I'm an English teacher.
A: Really? I'm a student. Welcome to Riyadh!
# meet: نتقابل; where: وين; from: من; live: أسكن; teacher: معلم; student: طالب; welcome: أهلًا وسهلًا
? Where is Lisa from? | Canada | Saudi Arabia | Australia | England
? What is Lisa's job? | An English teacher | A student | A doctor | A driver
? What does Omar do? | He is a student | He is a teacher | He is a doctor | He works in a bank

=== l-a1-taxi | In a Taxi | في التاكسي | travel | A=Driver, B=Fahad
A: Good evening. Where to?
B: Good evening. To the Hilton Hotel, please.
A: OK. Is this your first time in Jeddah?
B: Yes, it is. I'm here for two days.
A: Jeddah is beautiful. You must see the corniche.
B: Thank you. How long is the trip?
A: About twenty minutes.
B: Great. Can I pay by card?
A: Yes, of course.
# where to: وين تبغى; first time: أول مرة; must: لازم; trip: المشوار; about: تقريبًا; pay: أدفع; card: بطاقة
? Where does Fahad want to go? | The Hilton Hotel | The airport | The corniche | A restaurant
? How long is Fahad in Jeddah? | Two days | Two weeks | Twenty days | One day
? How long is the trip? | About twenty minutes | About two hours | About ten minutes | About an hour

=== l-a1-phone-number | What's Your Number? | وش رقمك؟ | daily | A=Nada, B=Reem
A: Reem, what's your phone number?
B: It's zero five zero, three four seven, two two eight one.
A: Sorry, can you say it again, please?
B: Sure. Zero five zero, three four seven, two two eight one.
A: Thanks. And what's your email?
B: It's reem dot ali at mail dot com.
A: Great. I can send you the photos tonight.
# number: رقم; again: مرة ثانية; email: إيميل; send: أرسل; photos: صور; tonight: الليلة
? What does Nada want first? | Reem's phone number | Reem's address | Reem's photos | Reem's car
? What will Nada send? | Photos | A letter | Money | A video
? When will Nada send them? | Tonight | Tomorrow | Next week | Now

=== l-a1-shop-shoes | Buying Shoes | شراء حذاء | daily | A=Shop assistant, B=Majed
A: Hello. Can I help you?
B: Yes, please. I want some running shoes.
A: What size are you?
B: Size forty-three.
A: What colour do you like?
B: Black or blue, please.
A: Here are some blue ones. Try them on.
B: They are very comfortable. How much are they?
A: They are two hundred and fifty riyals.
B: OK. I'll take them.
# help: أساعدك; running shoes: جزمة رياضية; size: مقاس; try on: تجرب; comfortable: مريحة; take: آخذ
? What does Majed want? | Running shoes | A shirt | A bag | A watch
? What size is Majed? | Forty-three | Thirty-four | Forty | Fifty-three
? How much are the shoes? | 250 riyals | 150 riyals | 205 riyals | 350 riyals

=== l-a1-time | What Time Is It? | كم الساعة؟ | daily | A=Sami, B=Ahmed
A: Excuse me, what time is it?
B: It's ten past four.
A: Oh no! My bus is at four fifteen.
B: Where is the bus stop?
A: It's next to the bank.
B: That's very close. You can walk there in two minutes.
A: Thank you very much!
B: You're welcome. Good luck!
# excuse me: لو سمحت; past: بعد; bus: باص; bus stop: موقف الباص; next to: جنب; close: قريب; walk: تمشي
? What time is it? | Ten past four | Four fifteen | Ten to four | Four o'clock
? Where is the bus stop? | Next to the bank | Next to the mosque | Next to the school | Next to the park
? How long does it take to walk there? | Two minutes | Ten minutes | Fifteen minutes | Twenty minutes

=== l-a1-family-photo | A Family Photo | صورة العائلة | daily | A=Huda, B=Sara
A: Who is this in the photo?
B: This is my father. He is sixty years old.
A: And who is the woman next to him?
B: That's my mother. And these are my two brothers.
A: Are they older than you?
B: No, they are younger. I am the oldest.
A: And the little girl?
B: That's my niece, Lulu. She is three.
# photo: صورة; woman: امرأة; older: أكبر; younger: أصغر; oldest: الأكبر; niece: بنت الأخ/الأخت
? How old is Sara's father? | Sixty | Sixteen | Fifty | Seventy
? How many brothers does Sara have? | Two | Three | One | Four
? Who is Lulu? | Sara's niece | Sara's sister | Sara's mother | Sara's daughter

=== l-a1-weather-report | The Weather Today | طقس اليوم | daily
Good morning. Here is the weather for today.
In Riyadh, it is sunny and hot. The temperature is thirty-eight degrees.
In Jeddah, it is hot and humid. The temperature is thirty-five degrees.
In Abha, it is cloudy and cool, with some rain in the afternoon. The temperature is twenty-two degrees.
Have a nice day!
# sunny: مشمس; hot: حار; humid: رطب; cloudy: غائم; cool: بارد شوي; rain: مطر; afternoon: العصر
? What is the weather like in Riyadh? | Sunny and hot | Cloudy and cool | Rainy | Cold
? What is the temperature in Jeddah? | 35 degrees | 38 degrees | 22 degrees | 25 degrees
? Where is it raining in the afternoon? | Abha | Riyadh | Jeddah | Dammam

=== l-a1-restaurant-order | Ordering Food | طلب الأكل | daily | A=Waiter, B=Khalid
A: Good afternoon. Are you ready to order?
B: Yes. I'd like a chicken burger, please.
A: With fries?
B: Yes, please. And a salad.
A: What would you like to drink?
B: Water, please.
A: Anything else?
B: No, thank you. That's all.
# ready: جاهز; order: تطلب; burger: برجر; fries: بطاطس; salad: سلطة; drink: تشرب; that's all: بس كذا
? What does Khalid order? | A chicken burger | A beef burger | Pizza | Fish
? What does he drink? | Water | Juice | Cola | Tea
? Does Khalid want anything else? | No | Yes, a dessert | Yes, coffee | Yes, soup

=== l-a1-classroom | First Day of Class | أول يوم في الفصل | work
Hello, everyone. Welcome to English class. My name is Mrs. Brown.
This class is on Sunday, Tuesday and Thursday, from nine to eleven.
Please bring a notebook and a pen every day.
Our classroom is room twelve, on the second floor.
Please don't use your phones in class. Thank you, and let's start!
# class: فصل / حصة; bring: جيبوا; notebook: دفتر; pen: قلم; classroom: الفصل; floor: الدور; start: نبدأ
? What days is the class? | Sunday, Tuesday and Thursday | Monday and Wednesday | Every day | Friday and Saturday
? What should students bring? | A notebook and a pen | A laptop | A dictionary | Their phones
? Where is the classroom? | Room twelve, second floor | Room two, first floor | Room twenty, second floor | Room twelve, first floor

=== l-a1-hotel-checkin | Checking In | تسجيل الدخول في الفندق | travel | A=Receptionist, B=Mrs. Hassan
A: Good evening. Welcome to the Sea View Hotel.
B: Good evening. I have a reservation. My name is Mona Hassan.
A: Yes, Mrs. Hassan. A double room for three nights.
B: That's right.
A: Can I see your passport, please?
B: Here you are.
A: Thank you. Your room is four oh six. Breakfast is from six to ten.
B: Is there Wi-Fi in the room?
A: Yes, it's free. The password is on your key card.
# reservation: حجز; double room: غرفة مزدوجة; nights: ليالي; passport: جواز; breakfast: فطور; free: مجاني; password: كلمة السر; key card: كرت الغرفة
? How many nights is Mrs. Hassan staying? | Three | Two | Four | Six
? What is her room number? | 406 | 604 | 46 | 460
? Where is the Wi-Fi password? | On the key card | On the door | On the TV | At reception

=== l-a1-directions | Where Is the Pharmacy? | وين الصيدلية؟ | daily | A=Tourist, B=Man
A: Excuse me. Is there a pharmacy near here?
B: Yes. Go straight on this street.
A: Straight on. OK.
B: Then turn left at the traffic lights.
A: Left at the lights.
B: The pharmacy is on your right, next to a supermarket.
A: Is it far?
B: No, it's about five minutes on foot.
A: Thank you!
# pharmacy: صيدلية; near: قريب; straight: سيدا; turn left: لف يسار; traffic lights: إشارة; right: يمين; far: بعيد; on foot: مشي
? What is the tourist looking for? | A pharmacy | A supermarket | A bank | A hotel
? Where should he turn left? | At the traffic lights | At the supermarket | At the mosque | At the end of the street
? What is next to the pharmacy? | A supermarket | A bank | A school | A park

=== l-a1-weekend-chat | The Weekend | نهاية الأسبوع | daily | A=Faisal, B=Nasser
A: Hi Nasser. What did you do at the weekend?
B: I went to the beach with my family. It was great.
A: Nice! Did you swim?
B: Yes, the water was warm. What about you?
A: I stayed at home. I watched football and slept a lot.
B: That's good. Sometimes we need to rest.
A: Yes. Next weekend, I want to go to the beach too.
# weekend: نهاية الأسبوع; went: رحت; swim: سبحت; warm: دافي; stayed: جلست; watched: تابعت; slept: نمت; rest: نرتاح
? Where did Nasser go? | To the beach | To the mall | To the desert | To a hotel
? What did Faisal do? | He stayed at home | He went swimming | He visited his family | He went to work
? What does Faisal want to do next weekend? | Go to the beach | Stay at home | Watch football | Go shopping

=== l-a1-supermarket-announcement | At the Supermarket | إعلان في السوبرماركت | daily
Good evening, shoppers.
Today we have a special offer on fruit.
Apples and bananas are only five riyals a kilo.
Orange juice is buy one, get one free.
The supermarket closes at midnight. Thank you for shopping with us.
# shoppers: المتسوقين; special offer: عرض خاص; kilo: كيلو; buy one, get one free: اشتر واحد والثاني مجانًا; closes: يقفل; midnight: نص الليل
? What is the special offer on? | Fruit | Meat | Bread | Milk
? How much are apples? | Five riyals a kilo | Fifteen riyals a kilo | Five riyals each | Ten riyals a kilo
? When does the supermarket close? | At midnight | At ten | At eleven | At nine

=== l-a1-doctor-appointment | Making an Appointment | حجز موعد | health | A=Receptionist, B=Ali
A: Good morning, City Clinic.
B: Good morning. I'd like to see a doctor, please.
A: What's the problem?
B: I have a bad cough.
A: OK. Is tomorrow at ten OK?
B: Sorry, I work in the morning. Is there an appointment in the afternoon?
A: Yes, at four thirty.
B: Perfect. My name is Ali Saeed.
A: Thank you, Mr. Saeed. See you tomorrow.
# clinic: عيادة; problem: المشكلة; cough: كحة; appointment: موعد; morning: الصباح; afternoon: العصر; perfect: ممتاز
? What is Ali's problem? | A bad cough | A headache | A toothache | A broken arm
? Why can't Ali come at ten? | He works in the morning | He is sleeping | He is travelling | He has school
? When is Ali's appointment? | Tomorrow at four thirty | Tomorrow at ten | Today at four thirty | Today at ten

=== l-a1-my-house | My House | بيتي | daily
Hi, I'm Noura. Let me tell you about my house.
My house is in Al Khobar. It has two floors.
Downstairs, there is a big living room and a kitchen.
Upstairs, there are three bedrooms and two bathrooms.
My bedroom is small, but I love it because it has a big window.
# floors: أدوار; downstairs: تحت; living room: صالة; kitchen: مطبخ; upstairs: فوق; bedrooms: غرف نوم; bathrooms: حمامات
? Where is Noura's house? | In Al Khobar | In Riyadh | In Jeddah | In Abha
? How many bedrooms are there? | Three | Two | Four | One
? Why does Noura love her bedroom? | It has a big window | It is very big | It is near the kitchen | It has a TV

=== l-a1-coffee-break | Coffee Break | استراحة قهوة | work | A=Mona, B=Hessa
A: Hessa, do you want a coffee?
B: Yes, please. I'm so tired today.
A: How do you like it?
B: With milk and no sugar, please.
A: OK. Do you want something to eat?
B: Yes, a croissant, please.
A: No problem. I'll be back in five minutes.
B: Thank you, Mona!
# tired: تعبانة; milk: حليب; sugar: سكر; something: شي; croissant: كرواسون; be back: أرجع
? How does Hessa like her coffee? | With milk and no sugar | Black with sugar | With milk and sugar | Black, no sugar
? What does Hessa want to eat? | A croissant | A sandwich | A cake | Nothing
? When will Mona be back? | In five minutes | In fifteen minutes | In an hour | Tomorrow

=== l-a1-hobbies-talk | What Do You Like? | وش تحب؟ | daily | A=Yousef, B=Adam
A: What do you like doing in your free time, Adam?
B: I like reading and playing tennis.
A: Tennis? Where do you play?
B: At a club near my house. I play on Mondays.
A: Cool. I like cooking and video games.
B: What do you cook?
A: Pasta, mostly. It's easy!
# free time: وقت الفراغ; reading: القراءة; tennis: تنس; club: نادي; cooking: الطبخ; mostly: غالبًا; easy: سهل
? What does Adam like? | Reading and tennis | Cooking and games | Football and swimming | Music and art
? When does Adam play tennis? | On Mondays | On Fridays | Every day | On weekends
? What does Yousef usually cook? | Pasta | Rice | Chicken | Pizza

=== l-a1-airport-announcement | At the Airport | في المطار | travel
Attention, please.
Flight SV one two three to Dubai is now boarding at gate fourteen.
Please have your passport and boarding pass ready.
Flight SV four five six to Cairo is delayed. The new time is eight thirty.
Thank you.
# attention: انتباه; flight: رحلة; boarding: صعود الطائرة; gate: بوابة; boarding pass: بطاقة الصعود; delayed: متأخرة
? Where is flight SV 123 going? | Dubai | Cairo | Riyadh | London
? Which gate is it at? | Fourteen | Forty | Four | Twelve
? What is the new time for the Cairo flight? | Eight thirty | Eight o'clock | Nine thirty | Six thirty

=== l-a1-lost-bag | A Lost Bag | شنطة ضايعة | travel | A=Officer, B=Lina
A: Hello. Can I help you?
B: Yes. I can't find my bag.
A: What does it look like?
B: It's a small red bag.
A: What is in it?
B: My wallet, my phone and my keys.
A: Wait a moment, please... Is this your bag?
B: Yes! Thank you so much!
# find: ألقى; look like: شكلها; small: صغيرة; wallet: محفظة; keys: مفاتيح; wait: انتظري; moment: لحظة
? What colour is Lina's bag? | Red | Black | Blue | Brown
? What is in the bag? | A wallet, a phone and keys | Clothes and shoes | Books and pens | Money only
? Does Lina find her bag? | Yes | No | Not yet | We don't know

=== l-a1-cooking-show | Making Tea | إعداد الشاي | daily
Today, let's make Saudi tea with mint.
First, boil some water.
Then put two spoons of tea in a teapot.
Add the hot water and some fresh mint leaves.
Wait three minutes. Add sugar if you like. Enjoy!
# boil: اغلي; spoons: ملاعق; teapot: إبريق; add: ضيف; fresh: طازج; mint leaves: أوراق نعناع; enjoy: بالعافية
? What do you do first? | Boil water | Add sugar | Add mint | Drink the tea
? How many spoons of tea do you need? | Two | Three | One | Four
? How long do you wait? | Three minutes | Thirty minutes | Two minutes | Ten minutes

=== l-a1-new-job | A New Job | وظيفة جديدة | work | A=Rakan, B=Turki
A: Turki! I have a new job!
B: Congratulations! Where?
A: At a hotel. I'm a receptionist.
B: Great! When do you start?
A: Next Sunday.
B: What time do you start work?
A: At seven in the morning. It's early, but I'm happy.
# new: جديد; congratulations: مبروك; receptionist: موظف استقبال; start: تبدأ; early: بدري; happy: مبسوط
? Where is Rakan's new job? | At a hotel | At a bank | At a school | At a hospital
? When does he start? | Next Sunday | Today | Tomorrow | Next month
? What time does he start work? | Seven in the morning | Nine in the morning | Seven in the evening | Eleven

=== l-a1-shopping-list | The Shopping List | قائمة المقاضي | daily | A=Mum, B=Saad
A: Saad, can you go to the shop for me?
B: Sure, Mum. What do you need?
A: We need eggs, bread and tomatoes.
B: How many eggs?
A: Twelve, please. And one big bag of rice.
B: OK. Anything else?
A: Yes, some chocolate for your sister.
B: Ha ha, OK!
# shop: البقالة; need: نحتاج; eggs: بيض; bread: خبز; tomatoes: طماطم; bag: كيس; rice: رز; chocolate: شوكولاتة
? How many eggs does Mum need? | Twelve | Two | Six | Twenty
? What is the chocolate for? | Saad's sister | Saad | Mum | Dad
? What size bag of rice? | Big | Small | Medium | Two small bags

=== l-a1-gym | At the Gym | في النادي | health | A=Trainer, B=Bader
A: Hi. Is this your first time at the gym?
B: Yes, it is.
A: Welcome. How often do you want to come?
B: Three times a week.
A: Good. Let's start with ten minutes on the bike.
B: OK. And then?
A: Then some exercises for your arms and legs.
B: Great. I'm ready!
# gym: نادي رياضي; first time: أول مرة; how often: كم مرة; bike: سيكل; exercises: تمارين; arms: يدين; legs: رجلين; ready: جاهز
? How often does Bader want to come? | Three times a week | Every day | Once a week | Twice a week
? What does he do first? | Ten minutes on the bike | Run outside | Swim | Lift weights
? Is it Bader's first time at the gym? | Yes | No | We don't know | He comes every week

=== l-a1-voicemail-friend | A Message from a Friend | رسالة صوتية من صديق | daily
Hi Saleh, it's Bandar.
Are you free on Thursday evening?
Some friends and I want to watch the match at my house.
It starts at nine. Please bring some snacks.
Call me back. Bye!
# free: فاضي; evening: المغرب / المساء; match: مباراة; starts: تبدأ; snacks: تسالي; call back: ترد علي
? What day is the plan? | Thursday | Friday | Tuesday | Saturday
? Where will they watch the match? | At Bandar's house | At a café | At the stadium | At Saleh's house
? What should Saleh bring? | Snacks | Drinks | A TV | Nothing

=== l-a1-library-card | At the Library | في المكتبة | culture | A=Librarian, B=Jana
A: Hello. Can I help you?
B: Hi. I want a library card, please.
A: Sure. What's your name?
B: Jana Al-Harbi.
A: And your address?
B: Fifteen King Fahd Road.
A: Thank you. Here's your card. You can take three books for two weeks.
B: Great, thanks!
# library card: بطاقة مكتبة; address: عنوان; road: شارع; take: تاخذين; weeks: أسابيع
? What does Jana want? | A library card | A book | A pen | A job
? How many books can she take? | Three | Two | Five | Four
? For how long? | Two weeks | Three weeks | One week | One month

=== l-a1-park-picnic | A Picnic | نزهة | daily | A=Dad, B=Rana
A: Rana, let's have a picnic in the park today.
B: Yay! Can we take sandwiches?
A: Yes. And some fruit and juice.
B: Can my friend Sama come too?
A: Of course. Ask her mum.
B: What time do we go?
A: At four. It's not hot then.
# picnic: نزهة; park: حديقة; sandwiches: ساندويتشات; fruit: فواكه; ask: اسألي; hot: حر
? Where are they going? | To the park | To the beach | To a restaurant | To the mall
? Who does Rana want to bring? | Her friend Sama | Her brother | Her cat | Her teacher
? What time do they go? | At four | At two | At six | At ten

=== l-a1-bus-tour | A City Bus Tour | جولة بالباص | travel
Welcome to the city bus tour!
The tour is one hour long.
First, we go to the old town. Then we see the big mosque and the museum.
After that, we stop at the market for twenty minutes.
Please stay in your seat when the bus is moving. Enjoy the tour!
# tour: جولة; old town: البلد القديمة; museum: متحف; market: سوق; stop: نوقف; seat: كرسي; moving: يمشي
? How long is the tour? | One hour | Two hours | Twenty minutes | Thirty minutes
? Where do they stop for twenty minutes? | The market | The museum | The mosque | The old town
? What should people do when the bus is moving? | Stay in their seats | Take photos outside | Stand up | Eat

=== l-a1-pet-shop | At the Pet Shop | في محل الحيوانات | daily | A=Boy, B=Seller
A: Hello! How much is this little cat?
B: She's three hundred riyals.
A: And the fish?
B: The small fish are ten riyals each.
A: I want two fish, please.
B: Do you have a fish tank?
A: No. How much is a small tank?
B: It's eighty riyals.
A: OK, two fish and a small tank, please.
# how much: بكم; each: الواحد; fish tank: حوض سمك; small: صغير
? How much is the cat? | 300 riyals | 30 riyals | 80 riyals | 10 riyals
? What does the boy buy? | Two fish and a tank | A cat | One fish | A dog
? How much is the small tank? | 80 riyals | 18 riyals | 100 riyals | 10 riyals

=== l-a1-thank-you-call | Calling Grandma | الاتصال بالجدة | daily | A=Grandma, B=Ziyad
A: Hello?
B: Hi Grandma! It's Ziyad.
A: Ziyad, my dear! How are you?
B: I'm fine, thank you. Thank you for the birthday present!
A: Do you like it?
B: Yes, I love it! The watch is beautiful.
A: I'm happy. Come and visit me on Friday.
B: OK, Grandma. See you on Friday!
# dear: حبيبي; fine: بخير; birthday present: هدية عيد الميلاد; watch: ساعة; beautiful: حلوة; visit: تزور
? Why is Ziyad calling? | To say thank you | To say happy birthday | To ask for money | To say sorry
? What was the present? | A watch | A phone | A book | A bike
? When will Ziyad visit? | On Friday | On Saturday | Today | Next month
`;
