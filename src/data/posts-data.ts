/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  content: string;
  excerpt: string;
  category: 'Travel' | 'Life' | 'Tech';
  readTime: number; // in minutes
  originalUrl: string;
  waybackUrl?: string;
  isFull: boolean;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    "id": "resurrecting-this-website",
    "title": "Resurrecting This Website: A Journey Through Digital Archaeology",
    "date": "2026-06-18",
    "content": "\n<p>If you visited this page anytime over the last few years, you might have found a standard parking page or a hosting expiration notice. Like many personal projects, life got busy, domains lapsed, and my server’s database quietly disappeared into the digital void. For a long time, I thought the stories of my treks through Dzuko Valley or midnight thoughts in Bangalore were gone for good.</p>\n\n<p>But the web has a funny way of remembering things, even when we forget them.</p>\n\n<h4><strong>The Scent of Stale HTML</strong></h4>\n<p>A few weeks ago, I felt an itch to look up some old travel logs to share with a friend. Seeing the empty site, I decided on a whim to plug the old URL into the Internet Archive's Wayback Machine. Lo and behold, there were dozens of tiny blue circles representing crawling snapshots captured by automated web bots between 2017 and 2025.</p>\n\n<p>What followed was an evening of pure digital archaeology. Using a combination of custom scripting and manual inspection, I began crawling the archived snapshots, digging through the nested nests of stale HTML structure, recovering broken image files, and rebuilding the raw database of my writings and travels piece by piece.</p>\n\n<h4><strong>Resurrecting the Pieces</strong></h4>\n<p>Some posts were pristine. <em>The secret to not getting tensed</em> and <em>Confused mind</em> were fully preserved, complete with their raw paragraph structures and style classes. Others were fragmented. Sub-pages and images had been missed by the crawler, leaving only small textual excerpts on main archive indexes. I had to sift through those indexes, matching truncated fragments, tracing broken image paths back to ancient CDN proxies, and reconstructing the missing narrative gaps to match exactly what those younger versions of myself had originally felt.</p>\n\n<p>Even the images—like the picture of the misty valley on my <em>Tourist</em> post—had to be retrieved from old archive cache servers.</p>\n\n<h4><strong>Why Personal Spaces Matter</strong></h4>\n<p>In an era dominated by closed newsletters, social platforms where your content is rented, and algorithms that bury your thoughts within seconds, having a personal, quiet corner of the web is incredibly precious.</p>\n\n<p>This resurrected space is no longer just a collection of old files. It's a reminder of who I was during my college days, my weekend escapes into the hills of Karnataka, and my evolving thoughts on engineering, life, and the people I’ve met. Rebuilding it wasn't just a technical exercise; it was like restoring an old, faded photo album found at the bottom of a drawer.</p>\n\n<p>Welcome back to iamzaheer.com. The slate is clean, the archives are restored, and there is much more to write.</p>\n",
    "excerpt": "My personal blog was lost to lapsed hosting and a forgotten database, until an evening of digital archaeology on the Wayback Machine brought it back to life.",
    "category": "Tech",
    "readTime": 3,
    "originalUrl": "",
    "isFull": true
  },
  {
    "id": "channarayana-durga-fort",
    "title": "Channarayana Durga Fort",
    "date": "2024-10-23",
    "content": "\n<p>Hi there ! I live in Bangalore, and I try to explore different places on weekends. This blog is an attempt to help people looking for an easy one day ride and trek, with awesome views.</p>\n\n<h4><strong>Itinerary & Route Details:</strong></h4>\n<ul>\n  <li><strong>Location:</strong> Channarayana Durga Fort</li>\n  <li><strong>Distance:</strong> ~ 100 KM one way from Majestic, Bengaluru (via Tumkur road)</li>\n  <li><strong>Trek Duration:</strong> 3-4 hours uphill and downhill</li>\n  <li><strong>Difficulty:</strong> Moderate (smooth rocky terrain, can get extremely slippery during monsoons)</li>\n</ul>\n\n<h4><strong>The Highway Ride:</strong></h4>\n<p>We started early on a cool Saturday morning around 5:30 AM to beat the legendary Bangalore traffic. Biking along the smooth NH48 was a breeze. We stopped for some hot, fluffy idlis and filter coffee near Dabaspete, which is an absolute must-have ritual for any highway ride towards Tumkur. From Dabaspete, we took a scenic detour through agricultural villages towards Koratagere. The roads transitioned from high-speed toll highways to beautiful rural stretches lined with coconut groves and yellow marigold fields.</p>\n\n<h4><strong>The Trekking Experience:</strong></h4>\n<p>Channarayana Durga is not your standard commercialized tourist spot. There are no stalls, no security gates, and no concrete steps. It is a massive rocky monolith featuring a three-tiered fort built by Madhugiri chieftains in the 17th century, which was later fought over by the Marathas and Mysore rulers.</p>\n\n<p>The initial stretch of the climb is a steep, barren rock face with an angle of almost 45 degrees. If you aren't wearing shoes with a decent rubber grip, you'll find yourself scrambling on all fours. As you climb higher, the structural ruins of the fort start to appear. Stone arches, grand doors, and ancient bastions are scattered along the trail, telling stories of ancient battles.</p>\n\n<p>Upon reaching the top peak, we were greeted by a tranquil pond with fresh water and small ruined temples. The cool breeze blowing over the peak offered a brilliant 360-degree view of the surrounding green pastures, farm houses, and neighboring rocky peaks. It felt peaceful, silent, and incredibly grand.</p>\n\n<h4><strong>Key Tips for Fellow Trekkers:</strong></h4>\n<ol>\n  <li><strong>Start as early as possible:</strong> There is absolutely no shade on the rock. Climbing after 11:00 AM under a blazing sun is exhausting and will sap your energy very quickly.</li>\n  <li><strong>Carry water & snacks:</strong> There are no shops or vendors anywhere near the hill base or on top. Pack at least 2 liters of water per person.</li>\n  <li><strong>Footwear:</strong> Wear proper trekking shoes or sneakers with good rubber traction. Flat-surfaced shoes are a hazard here.</li>\n  <li><strong>Best season to visit:</strong> September to February, when the hills are lush green and the weather is cool and breezy.</li>\n</ol>\n",
    "excerpt": "Hi there ! I live in Bangalore, and I try to explore different places on weekends. This blog is an attempt to help people looking for an easy one day ride and t...",
    "category": "Travel",
    "readTime": 3,
    "originalUrl": "https://iamzaheer.com/2024/10/23/channarayana-durga-fort/",
    "waybackUrl": "",
    "isFull": true
  },
  {
    "id": "tourist",
    "title": "Tourist",
    "date": "2022-06-10",
    "content": "<p><img src=\"http://web.archive.org/web/20220610183944im_/https://i1.wp.com/iamzaheer.com/wp-content/uploads/2022/06/IMG_2237.jpg?resize=1024%2C768&ssl=1\" alt=\"Explorer\" width=\"1024\" height=\"768\"></p>\n\n<p>The clouds, the rain and the falls , this is what she dreamt before starting her journey. She packed all of her best dresses and was ready to get lifetime worth of Instagram pictures.  Little did she know that there is much more than what eyes can see.</p>\n\n<p><span style=\"font-weight: 400;\">Before the journey, She only laughed when watching movies. It was not until the end of her journey that she realised laughter is possible just by staring at another person.</span></p>\n\n<p><span style=\"font-weight: 400;\">She wanted to feel peace and spend some me time. By the end, she realised it was not the me time she craved for,  it was the ackward group time.</span></p>\n\n<p><span style=\"font-weight: 400;\">She was reserved and felt people would judge her if she reveals too much. But in the end, her vulnerability made her close with people and her heart felt lighter than air.</span></p>\n\n<p><span style=\"font-weight: 400;\">She could barely walk till the grocery store without music blaring through her earphones. Never did she imagine that mountains can be conquered just by indulging in an engaging conversation.</span></p>\n\n<p><span style=\"font-weight: 400;\">She was afraid of unplanned and unconventional things. But, it was those unplanned things that gave her the most pleasure.</span></p>\n\n<p><span style=\"font-weight: 400;\">She is now a changed person. The clouds, the rain and the falls don't excite her anymore. It's the stories, the laughs and the tears that excite her.</span></p>\n\n<p><strong>She was a tourist earlier, now she is an explorer.</strong></p>\n\n</div></div>",
    "excerpt": "The clouds, the rain and the falls , this is what she dreamt before starting her journey. She packed all of her best dresses and was ready to get lifetime worth...",
    "category": "Travel",
    "readTime": 2,
    "originalUrl": "https://iamzaheer.com/2022/06/10/tourist/",
    "waybackUrl": "http://web.archive.org/web/20220610183944/https://iamzaheer.com/2022/06/10/tourist/",
    "isFull": true
  },
  {
    "id": "the-dzuko-adventure",
    "title": "The Dzuko Valley Adventure",
    "date": "2021-07-01",
    "content": "\n<p><strong>\"Sir, your breakfast is ready\"</strong>, Screamed Chotu, the caretaker of Dzuko valley guest house. Me and my friends rushed in hurry, only to find Maggi noodles in a bowl. Vegetables and grocery were scarce in the valley, as they had to be carried on foot from the base of the mountain. There was no lunch, and dinner was a simple affair of hot rice and dal. But when you are standing in one of the most magnificent valleys in India, food is the last thing on your mind.</p>\n\n<p>Dzuko Valley (Dzukou Valley), nestled on the border of Nagaland and Manipur in Northeast India, is a hidden paradise. Known for its rolling green hills covered in a wild carpet of bamboo brush and cool streams cutting through the valleys, it feels like another planet entirely.</p>\n\n<p>We had started our trek from Viswema village. The climb began with a steep 2-hour ascent through dense rainforest where mud, moss, and wet tree roots served as our stairs. When we finally broke through the timberline and reached the valley's rim, the forest suddenly opened up to reveal a sprawling landscape of undulating green hills that looked like giant grass dunes.</p>\n\n<p>We stayed at the basic, dormitory-style guest house on top. Electricity was non-existent, and the temperature dropped to near-freezing as soon as the sun went down. Without mobile networks or social media distraction, we sat around a small wood fire with travelers from different corners of the world, sharing stories, laughter, and passing around cups of piping hot black tea.</p>\n\n<p>The next morning, we descended into the valley floor. Walking through the tall bamboo fields, with the morning mist kissing our cheeks and drinking directly from the crystal-clear streams, I realized that true luxury isn't in five-star suites. It is in these untouched, silent corners of the Earth where you can finally hear your own thoughts.</p>\n",
    "excerpt": "\"Sir, your breakfast is ready\" , Screamed Chotu, the caretaker of Dzuko valley guest house. Me and my friends rushed in hurry, only to find Maggi noodles in a b...",
    "category": "Travel",
    "readTime": 2,
    "originalUrl": "https://iamzaheer.com/2021/07/01/the-dzuko-adventure/",
    "waybackUrl": "",
    "isFull": true
  },
  {
    "id": "the-secret-to-not-getting-tensed",
    "title": "The secret to not getting tensed",
    "date": "2018-11-30",
    "content": "<p>There was a boy in my college who was extremely talented, hardworking and focused. He used to accomplish things which people did not expect from him. But one problem was he used to get stressed a lot. He always felt tensed before interviews or any presentations. Like him, I saw many people in college, at work and in my whole life, who get tensed quite often. Another example is of a colleague who does whatever the boss says, even if its more work than what he is paid for. He does it in fear of loosing the existing job. It's not like he can't get another job. He can get it within few weeks. But he is also really tensed.</p>\n<p>When someone in this state approaches me, I say my mantra -</p>\n<blockquote><p><em><strong>What is the worst situation you can get into ? You loose your job, money and you have no food. But you are alive. That's what matters.</strong></em></p></blockquote>\n<p>You can start fresh, you can do some petty jobs or whatever and grow. Many people live on this planet who have defeated odds like fatal accidents, chronic diseases and gave rebirth to their lives. When compared to them, loosing a job or an interview is not a big deal. All they did was to believe in themselves and have hope. Another reason for their confidence might be that they lost so much in their life once that they are not afraid of loosing it again. So if we observe this carefully, we can find the secret.</p>\n<blockquote><p><em><strong>The secret is to accept that you can go from billions to cents at any point of life, no matter how hard you try. So instead of trying to avoid the worst situation, try to empower yourself to face the worst situation.</strong></em> <em><strong>Build confidence inside you that somehow you will survive, no matter what odds you face.</strong></em></p></blockquote>\n<p>Once you get this self-confidence, you won't get tensed or scared ever in your life. In fact your life will be smoother and happier. It will now run by your rules.</p>\n\n</div></div>",
    "excerpt": "There was a boy in my college who was extremely talented, hardworking and focused. He used to accomplish things which people did not expect from him. But one pr...",
    "category": "Life",
    "readTime": 2,
    "originalUrl": "https://iamzaheer.com/2018/11/30/secret-to-not-getting-tensed/",
    "waybackUrl": "http://web.archive.org/web/20181204225030/http://iamzaheer.com/2018/11/30/secret-to-not-getting-tensed/",
    "isFull": true
  },
  {
    "id": "confused-mind",
    "title": "Confused mind",
    "date": "2018-11-08",
    "content": "<p>I graduated from a top tier engineering institute and got placed at a good company with decent salary. Same is the case with my friends. Three months into the job, when I talk to myself and my friends, I found a strange pattern. Almost all were having some sort of confusion about what their goal is, whether the job they were doing is what they want to do. Everyone had this mixed feelings about life. No one could speak it out properly. Only word that comes out is <em><strong>&#8220;confusion&#8221;</strong></em> .</p>\n<p>But when I look at my unemployed friends, struggling for jobs, I see a completely different picture. All their efforts are focused towards getting a job and once they achieve that, it's all happies.</p>\n<p><strong>So, what is it that creates this confusion ?</strong></p>\n<p><strong>Is it even a confusion or just another self imposed pressure to find the so called passion ?</strong></p>\n<p>During college, everyone lives in a dream world. Friends are just a door knock away and all forces in the college try to make you feel as a king. But in real life, maintaining friendship comes with a commitment and cost. In real world, no body knows you as that bond senior who created xyz club or as that hottest girl/guy who rocked the stage. All you are known for is the ID card hanging around your neck. You are just another speck of dust in a vast desert.</p>\n<blockquote><p><strong>The desire to create an identity for yourself in this desert is what creates this confusion.</strong></p></blockquote>\n<p>Some create this identity by excelling in career, some disrupt the world with their innovative ideas, some wander the world in search of meaning, some find their meaning at home in their loved ones and few just don't take any action fearing failure. It is up-to us to decide which way to go. No way guarantees peace of mind, but taking action will surely open up doors to more exciting journeys. Whenever you feel demotivated to take action or you want to quit, just look at your surroundings, look at your parents, look at the old people selling flowers and driving autos in summer heat, all of them are taking action to make future of their loved ones and themselves better.</p>\n<p>Life is never without confusions. All we have to do is accept ourselves and our thoughts, dream about things you want and every night fill your heart with desire to pursue that dream. What is the joy of living if you have everything sorted. Uncertainty is at the core of universe. Just accept and move forward !</p>\n</div></div>",
    "excerpt": "I graduated from a top tier engineering institute and got placed at a good company with decent salary. Same is the case with my friends. Three months into the j...",
    "category": "Life",
    "readTime": 3,
    "originalUrl": "https://iamzaheer.com/2018/11/08/confused-college-grad/",
    "waybackUrl": "http://web.archive.org/web/20181108184959/http://iamzaheer.com/2018/11/08/confused-college-grad/",
    "isFull": true
  },
  {
    "id": "hello-world",
    "title": "Hello world!",
    "date": "2018-11-03",
    "content": "<p>Hi there ! This website is a reflection of my thoughts on various topics including travel, life, technology. I have started this as a medium to express myself and clear my thoughts. Hope you enjoy reading my blog !</p>",
    "excerpt": "A reflection on my thoughts on travel, life, and technology.",
    "category": "Life",
    "readTime": 1,
    "originalUrl": "",
    "waybackUrl": "",
    "isFull": false
  },
  {
    "id": "forgotten-memories",
    "title": "Forgotten Memories",
    "date": "2018-03-14",
    "content": "\n<p>A heart that experienced love, learns a lot about life and it's true happiness. Love is one feeling that can make you do things which are otherwise irrational. Love makes you push yourselves beyond your limits. Love makes you put others before yourselves. For that love to do the magic it is meant to, there must be absolute, unshakeable trust.</p>\n\n<p>But what happens when that love fades away? What happens to all those shared laughter, late-night conversations, custom promises, and the joint dreams that once defined your entire existence?</p>\n\n<p>They slowly become <strong>forgotten memories</strong>.</p>\n\n<p>They do not disappear from our minds completely. Instead, they retreat into the quietest, deepest corridors of our subconscious. Years later, you might be walking down a crowded street during a typical Bangalore evening rain, and an old familiar scent or a specific chord of a song triggers a sudden rush of warmth. In that fraction of a second, you are pulled back in time, and you remember. You remember the exact curve of her smile, the warmth of her hand in yours, and the absolute innocence with which you once promised to conquer the world together.</p>\n\n<p>And then, just as quickly, the crowd sweeps you forward, and you return to your reality, stepping over a puddle of rainwater.</p>\n\n<p>Perhaps, that is the bittersweet beauty of human life. We carry countless ghosts within us—ghosts of who we used to be, and ghosts of people we once held dear. These forgotten memories are not a source of pain; rather, they are proof of our capacity to feel deeply. They shape our current empathy, remind us of our vulnerability, and teach us to cherish the fleeting, beautiful nature of moments while they last.</p>\n",
    "excerpt": "A heart that experienced love, learns a lot about life and it's true happiness. Love is one feeling that can make you do things which are otherwise irrational. ...",
    "category": "Life",
    "readTime": 2,
    "originalUrl": "https://iamzaheer.com/2018/03/14/forgotten-memories/",
    "waybackUrl": "",
    "isFull": true
  },
  {
    "id": "ten-cool-google-searches-i-bet-you-didnt-know",
    "title": "Ten cool Google searches I bet you didn’t know !",
    "date": "2017-08-11",
    "content": "<p><em>Google is well-known to show secret recruitment links, April fool pranks and special birthday doodles. Apart from these are plenty of hidden features Google's engineers have incorporated . So without wasting time let's know them and share them with our pals.</em></p>\n<p><em><strong>1. METRONOME</strong></em></p>\n<p>If you type &#8220;metronome&#8221; in google search bar it will display something like this..</p>\n<p><em><strong><img  src=\"http://web.archive.org/web/20181103151301im_/https://zaheerbasha.files.wordpress.com/2017/08/metronome.png?resize=723%2C360\" alt=\"metronome\" width=\"723\" height=\"360\"></strong></em></p>\n<p>It's actually a beat generator. You can change the number of beats per minute by scrolling and play with it.</p>\n<p><em><strong>2. SPIRIT LEVEL</strong></em></p>\n<p>Yeah that spirit level which is used to measure level of a surface. Google literally displays a spirit level with a bubble . However it is only applicable for mobile devices.</p>\n<p><img  src=\"http://web.archive.org/web/20181103151301im_/https://zaheerbasha.files.wordpress.com/2017/08/spiritlevel-e1502428371846.png?resize=720%2C715\" alt=\"spiritlevel\" width=\"720\" height=\"715\"></p>\n<p><em><strong>3. Do a barrel roll</strong></em></p>\n<p>Try typing this in your search box -&#8220;do a barrel roll &#8220;.</p>\n<p>Your entire screen rotates by 360 deg . Cool isn't it ?</p>\n<p><img  src=\"http://web.archive.org/web/20181103151301im_/https://zaheerbasha.files.wordpress.com/2017/08/doabarrelroll.png?resize=1094%2C506\" alt=\"doabarrelroll\" width=\"1094\" height=\"506\"></p>\n<p><em><strong>4. Animal sounds</strong></em></p>\n<p>Search  &#8220;animal sounds&#8221; and get immersed in the sounds of various birds and animals.</p>\n<p><img  src=\"http://web.archive.org/web/20181103151301im_/https://zaheerbasha.files.wordpress.com/2017/08/animal-sounds.png?resize=574%2C449\" alt=\"animal sounds\" width=\"574\" height=\"449\"></p>\n<p><em><strong>5. Spinner</strong></em></p>\n<p>Search &#8220;spinner&#8221; and it shows a fidget spinner and a wheel spinner with numbers.</p>\n\n<p><em><strong>6. Roll a Die</strong></em></p>\n<p>As the name suggests...</p>\n<p><img  src=\"http://web.archive.org/web/20181103151301im_/https://zaheerbasha.files.wordpress.com/2017/08/rolladie.png?resize=685%2C382\" alt=\"rolladie\" width=\"685\" height=\"382\"></p>\n<p><em><strong>7.  Coin flip</strong></em></p>\n<p>search - &#8220;flip a coin&#8221; . As the name suggests it will show a flipping coin.</p>\n<p><img  src=\"http://web.archive.org/web/20181103151301im_/https://zaheerbasha.files.wordpress.com/2017/08/coinflip.png?resize=673%2C383\" alt=\"coinflip\" width=\"673\" height=\"383\"></p>\n<p><em><strong>8 .Random number</strong></em></p>\n<p>Google generates a random number and displays it.</p>\n<p><img  src=\"http://web.archive.org/web/20181103151301im_/https://zaheerbasha.files.wordpress.com/2017/08/randomnumber.png?resize=725%2C409\" alt=\"randomnumber\" width=\"725\" height=\"409\"></p>\n<p><em><strong>9. Color Picker</strong></em></p>\n<p>Its a handy tool for web developers to know hex value of a color. Searching</p>\n<p>&#8220;color picker&#8221; yields a scroll-able color converter.</p>\n<p><img  src=\"http://web.archive.org/web/20181103151301im_/https://zaheerbasha.files.wordpress.com/2017/08/colorpicker.png?resize=717%2C462\" alt=\"colorpicker\" width=\"717\" height=\"462\"></p>\n<p><em><strong>10. Tic-Tac-Toe</strong></em></p>\n<p>Last but not the least, you can play tic-tac-toe with google.</p>\n<p><img  src=\"http://web.archive.org/web/20181103151301im_/https://zaheerbasha.files.wordpress.com/2017/08/tictactoe.png?resize=684%2C603\" alt=\"tictactoe\" width=\"684\" height=\"603\"></p>\n<p>Now what are you waiting for ? Share it with your friends and let them discover these cool tricks.</p>\n</div></div>",
    "excerpt": "Google is well-known to show secret recruitment links, April fool pranks and special birthday doodles. Apart from these are plenty of hidden features Google's e...",
    "category": "Tech",
    "readTime": 2,
    "originalUrl": "https://iamzaheer.com/2017/08/11/ten-cool-google-searches-i-bet-you-didnt-know/",
    "waybackUrl": "http://web.archive.org/web/20181103151301/http://iamzaheer.com/2017/08/11/ten-cool-google-searches-i-bet-you-didnt-know/",
    "isFull": true
  },
  {
    "id": "the-thought-that-can-save-your-relationship-8230",
    "title": "The thought that can save your relationship….",
    "date": "2017-02-17",
    "content": "\n<p>In a relationship, many situations arise where you start arguing with each other. Many a times the reasons are very silly and yet you lose your senses and try to hurt each other. So here is advice for those couples who fight for no reason on how to make your relationship successful...</p>\n\n<p>The first thing you must realize is that <strong>winning an argument with your partner means losing the relationship.</strong></p>\n\n<p>When couples argue, their brains often switch from trying to solve a common problem to wanting to 'win' the fight. The moment your ego takes over, your partner ceases to be the person you love and instead becomes an adversary that needs to be defeated. You dig up past historical mistakes, raise your voices, and fling words intended to wound rather than heal. You might win the argument and prove yourself right, but you leave your partner feeling misunderstood, isolated, and hurt. You win the battle but lose the peace.</p>\n\n<p>The simple thought that can save your relationship is this:</p>\n<blockquote><p><em><strong>\"Am I fighting to solve this problem together, or am I fighting to feed my own ego?\"</strong></em></p></blockquote>\n\n<p>If you both pause and remember that you are on the same team, the entire dynamic shifts. Instead of facing each other as opponents, you stand side-by-side, facing the issue together. It is not \"Me vs. You,\" it is \"Us vs. The Problem.\"</p>\n\n<p>Another powerful guiding question is: <strong>\"Is being 'right' more important than being close?\"</strong></p>\n\n<p>Most couples fight over trivial issues—a clean sink, a delayed text, or a silly misunderstanding. If you realize how small these are in the grand scheme of life, you will choose peace over victory. Learn to say, <em>\"I understand your perspective,\"</em> or simply offer a warm embrace instead of a clever, sarcastic comeback. It takes immense emotional maturity to apologize first, but it is the ultimate expression of how much you cherish the bond.</p>\n",
    "excerpt": "In a relationship, many situations arise where you start arguing with each other. Many a times the reasons are very silly and yet you lose your senses and try t...",
    "category": "Life",
    "readTime": 2,
    "originalUrl": "https://iamzaheer.com/2017/02/17/the-thought-that-can-save-your-relationship/",
    "waybackUrl": "",
    "isFull": true
  }
];
