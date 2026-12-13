/* =====================================================================
   COURSE CONTENT — ENGLISH VERSION (window.MODULES_EN)
   Same structure and lesson ids as js/content.js, so progress is shared
   between languages. Keep the two files in sync when editing lessons.
   ===================================================================== */
window.MODULES_EN = [
{
  id: 'm1', title: 'What AI is and what it isn\'t', zone: 'The Clearing of Beginnings', subtitle: 'The basics, without complicated terms', color: '#22A55B', icon: 'spark',
  lessons: [
  { id: 'm1l1', title: 'AI is already in your life', steps: [
    {t:'info', title:'An ordinary day, full of AI', guide:'Before we get to ChatGPT, let\'s see how much AI you already use. Tap each moment of the day.',
      body:'Artificial intelligence didn\'t arrive with ChatGPT. It has been working for years in your phone, your e-mail and your everyday apps, usually without you noticing.',
      visual:{type:'reveal', layout:'timeline', items:[
        {icon:'📱', label:'7:00 · You unlock your phone', text:'Your phone recognises your face. An AI model learned from millions of faces how to tell one person\'s features from another\'s.'},
        {icon:'🗺️', label:'8:10 · You set off for work', text:'The maps app estimates the traffic and suggests another route. The AI learns from the journey data of millions of users.'},
        {icon:'📧', label:'9:30 · You open your e-mail', text:'Spam messages have already landed in a separate folder. The filter learned from messages other people marked as spam.'},
        {icon:'💳', label:'13:00 · You pay by card', text:'Within milliseconds, the bank checks whether the payment matches your usual habits. If it looks unusual, it can block it.'},
        {icon:'🎬', label:'21:00 · You watch a film', text:'The platform recommends what to watch, based on what you\'ve watched and what people with similar tastes have watched.'}
      ]}},
    {t:'info', title:'Traditional program or AI? The key difference', guide:'This is the most important idea in the whole lesson.',
      body:'A <b>traditional program</b> works like a recipe: a programmer writes the rules step by step (“if the message contains word X, move it to spam”). The problem: spammers change their wording, and the rules fall behind.<br><br>An <b>AI system</b> isn\'t given the rules. It\'s given <b>examples</b> (millions of messages labelled “spam” or “normal”) and works out the patterns by itself. That\'s why it can also handle messages it has never seen before.',
      visual:{type:'compare',
        left:{icon:'📋', title:'Traditional program', lines:['A person writes the rules','The rules are fixed','Does exactly what it\'s told','Can\'t cope with new situations']},
        right:{icon:'🧠', title:'AI system', lines:['A person provides examples','The system forms its own patterns','Copes with new cases too','Can fail in unexpected ways']}}},
    {t:'info', title:'Why now?', guide:'Tap “Next step” to see the three ingredients.',
      body:'The idea of artificial intelligence has been around since the 1950s. The boom of recent years comes from three ingredients coming together. In November 2022, the launch of ChatGPT meant that anyone could talk directly to such a system.',
      visual:{type:'steps', items:[
        {icon:'🗂️', label:'Data', text:'The internet has gathered huge amounts of text, images and recordings that systems can learn from.'},
        {icon:'⚡', label:'Computing power', text:'Graphics cards, originally made for video games, turned out to be perfect for the calculations AI needs.'},
        {icon:'🧩', label:'New methods', text:'In 2017, Google researchers published the “Transformer” architecture, which almost all of today\'s assistants are built on.'}
      ]}},
    {t:'spot', q:'Read about Maria\'s day and tap the moments when she uses AI', segments:[
      'Maria ', {p:'unlocks her phone with her face', hit:true}, ', then ', {p:'makes a coffee with the espresso machine', hit:false}, '. In the car, ', {p:'the maps app warns her about traffic', hit:true}, '. At lunchtime she ', {p:'counts the change she got at the market', hit:false}, ', and in the evening ', {p:'YouTube suggests a new video', hit:true}, '.'
    ], explain:'Face unlock uses a model that has learned to tell your features apart from other people\'s. The maps app estimates traffic from the journey data of many users, and YouTube suggests videos based on what you and people with similar tastes have watched. The espresso machine follows a fixed program, and counting change is simple arithmetic, with no learning involved.'},
    {t:'sort', q:'Traditional program or AI? Put each example in its place', buckets:['📋 Traditional program','🧠 AI'], items:[
      {text:'A pocket calculator', b:0},{text:'The spam filter in your e-mail', b:1},{text:'A SUM formula in Excel', b:0},
      {text:'Voice command recognition', b:1},{text:'A traffic light on a fixed timer', b:0},{text:'Product recommendations in an online shop', b:1}
    ], explain:'The calculator, the Excel SUM formula and the fixed-timer traffic light carry out exactly the rules a person wrote, the same way every time. The spam filter, voice recognition and recommendations formed their patterns from a great many examples, so they can also handle situations they\'ve never met. The key question is always the same: did it learn from examples, or does it follow a recipe?'},
    {t:'mcq', explain:'A system becomes AI through the way it was built: it wasn\'t given rules written step by step, but a great many examples, from which it formed its own patterns. That\'s why it copes with new cases, but it can also make mistakes you wouldn\'t expect.', q:'What makes a system “AI”?', options:['The fact that it\'s very fast','The fact that it forms its own patterns from examples','The fact that it runs on the internet','The fact that it\'s expensive'], answer:1,
      feedback:['A traditional calculator is very fast too. Speed doesn\'t make it AI.','Exactly. Learning from examples is the key difference.','Plenty of traditional programs run on the internet.','Price has nothing to do with how it works.']},
    {t:'tf', q:'Artificial intelligence is a technology of the future that we don\'t yet use in everyday life.', answer:false, explain:'AI is already in your phone (face recognition, the keyboard that suggests words), in maps apps, in your e-mail filter and in the bank systems that check payments. What\'s new since 2022 is that you can talk directly, in everyday language, to assistants such as ChatGPT, Claude or Gemini.'},
    {t:'recap', points:['AI is already present in many of the apps you use every day.','A traditional program follows rules written by people. An AI system forms its own patterns from examples.','The recent boom comes from lots of data, computing power and new methods.']}
  ]},
  { id: 'm1l2', title: 'What “AI” actually means', steps: [
    {t:'info', title:'A family of technologies', guide:'Tap each circle, from the outside in.',
      body:'You\'ll hear lots of terms: AI, machine learning, deep learning, generative AI. They aren\'t different things, but circles nested inside each other, from the broadest to the most specific.',
      visual:{type:'reveal', layout:'rings', items:[
        {label:'Artificial intelligence', text:'The whole field: systems that perform tasks which usually require human intelligence (recognition, language, recommendations, decisions).'},
        {label:'Machine learning', text:'The method by which a system learns from examples instead of being given written rules. Almost all modern AI is built this way.'},
        {label:'Deep learning', text:'Machine learning with very large “neural networks” that have many layers. It brought the big breakthroughs in images, voice and language.'},
        {label:'Generative AI', text:'Systems that create new content: text, images, sound, code. ChatGPT, Claude, Gemini and Copilot belong here.'}
      ]}},
    {t:'info', title:'It doesn\'t think like us', guide:'This is where most misunderstandings happen.',
      body:'AI has no thoughts, intentions or emotions. There\'s no evidence that today\'s systems are conscious.<br><br>A chatbot may write “I\'m happy to help” because it has seen millions of texts where people write that, not because it feels anything. It\'s like a <b>very sophisticated mirror of human language</b>: it reflects the patterns in texts, with all their good and bad.',
      visual:{type:'compare',
        left:{icon:'🙂', title:'What it seems like', lines:['It understands what I say','It has opinions','It\'s sure of itself','It knows everything']},
        right:{icon:'🔍', title:'What actually happens', lines:['It recognises patterns in text','It reproduces common phrasing','The confident tone is just style','It only knows what it learned']}}},
    {t:'info', title:'Specialised or general?', guide:'Move along the line and see where each one sits.',
      body:'All the AI that exists today is <b>specialised</b>: very good at some tasks, weak at others. A chatbot seems to know everything, but it has clear limits. A <b>general</b> AI, capable of any intellectual task like a human, remains a subject of research and debate.',
      visual:{type:'reveal', layout:'line', items:[
        {icon:'🧮', label:'Calculator', text:'Not AI. It follows fixed rules, with no learning.'},
        {icon:'♟️', label:'Chess AI', text:'Narrowly specialised: it beats any champion, but can\'t write an e-mail.'},
        {icon:'💬', label:'Chatbot', text:'Broadly specialised: it writes, summarises, translates, explains. But it gets calculations wrong, can make up information and doesn\'t act in the world by itself.'},
        {icon:'❓', label:'General AI', text:'Hypothetical. It doesn\'t exist today. Experts disagree on when, or even whether, it will appear.'}
      ]}},
    {t:'flip', q:'Myth or fact? Flip each card', cards:[
      {front:'“AI thinks like a human.”', tag:'Myth', back:'It recognises statistical patterns. It has no thoughts or intentions.'},
      {front:'“AI can be wrong with great confidence.”', tag:'Fact', back:'A confident tone doesn\'t guarantee the answer is correct.'},
      {front:'“AI will replace every job tomorrow.”', tag:'Myth', back:'It mostly changes tasks within jobs, not whole jobs overnight.'},
      {front:'“AI is only as good as its data.”', tag:'Fact', back:'Too little, outdated or unbalanced data leads to poor results.'}
    ]},
    {t:'match', q:'Match each term with its explanation', pairs:[['Artificial intelligence','The whole field'],['Machine learning','Learning from examples'],['Deep learning','Large neural networks'],['Generative AI','Creates new content']], explain:'Think of Russian nesting dolls. Artificial intelligence is the whole field. Machine learning is the method by which almost all modern AI learns from examples. Deep learning uses very large neural networks, and generative AI (ChatGPT, Claude, Gemini) is built on it and creates new content.'},
    {t:'mcq', explain:'Today\'s AI recognises statistical patterns in huge amounts of data and uses them to answer. That explains its fluency with language and recognition, and also why its answers can be fluent yet wrong: it produces what is plausible, not what it has checked.', q:'Which description best fits today\'s AI?', options:['A program that thinks exactly like a human','A system that learns patterns from data and applies them','A database containing all the correct answers','A robot that can do any task'], answer:1,
      feedback:['It can look that way, but it doesn\'t think like a human.','Exactly. That\'s where both its strengths and its mistakes come from.','It doesn\'t look up ready-made answers. It generates them.','That would be general AI, which doesn\'t exist today.']},
    {t:'tf', q:'A chatbot can write a text very well and, at the same time, get a simple calculation wrong.', answer:true, explain:'A chatbot works with language: it produces plausible words, it doesn\'t calculate like a calculator. With a long multiplication it may write a result that “looks right” without being right. Some apps run a small calculation program in the background, which reduces mistakes, but you check important figures anyway.'},
    {t:'recap', points:['AI, machine learning, deep learning and generative AI are circles nested inside each other.','AI doesn\'t think or feel. It reflects the patterns in the data it learned from.','All of today\'s AI is specialised, chatbots included.']}
  ]},
  { id: 'm1l3', title: 'How a machine learns', steps: [
    {t:'info', title:'Learning from examples', guide:'Move the slider and watch what happens to the accuracy.',
      body:'Think about how a child learns what a cat is. They see lots of cats, they\'re told “that\'s a cat”, and after a while they recognise one they\'ve never seen before.<br><br>An AI system does something similar, except that it needs <b>far more examples</b> than a child.',
      visual:{type:'slider', label:'How many labelled photos does the system get?', note:'Illustrative values', stops:[
        {label:'10', bar:52, caption:'Almost random. It hasn\'t seen enough cats to tell them apart from dogs.'},
        {label:'100', bar:71, caption:'It starts to pick up the patterns: pointed ears, whiskers, the shape of the muzzle.'},
        {label:'10,000', bar:90, caption:'It recognises most cats, but still gets blurry photos wrong.'},
        {label:'1,000,000', bar:97, caption:'Very accurate, but still not perfect. No amount of data removes mistakes completely.'}
      ]}},
    {t:'info', title:'How it “learns”, in practice', guide:'Tap “Next step” to go round the cycle.',
      body:'Inside, the system has a huge number of “tuning knobs” called <b>parameters</b>. Large models have billions of them. Training means repeating a simple cycle a great many times:',
      visual:{type:'steps', cycle:true, items:[
        {icon:'🎯', label:'Guess', text:'The system receives an example and gives an answer: “cat, 60%”.'},
        {icon:'✅', label:'Compare', text:'The answer is compared with the correct label added by people: “dog”.'},
        {icon:'🔧', label:'Adjust', text:'The parameters are tweaked slightly, so that next time the mistake is smaller.'},
        {icon:'🔁', label:'Repeat', text:'The cycle repeats millions of times, on millions of examples, until mistakes become rare.'}
      ]}},
    {t:'info', title:'The data decides the result', guide:'Switch between the two versions.',
      body:'An AI system is only as good as the data it learned from. If the data was <b>scarce</b>, it makes frequent mistakes. If it was <b>unbalanced</b>, it picks up the imbalances. If it\'s <b>outdated</b>, it doesn\'t know what has changed.',
      visual:{type:'toggle', q:'A system that recognises plant diseases. How does it cope in winter?', options:[
        {label:'Trained only on summer photos', bar:48, barLabel:'Winter accuracy', caption:'It has never seen frosted leaves or winter light, so it gets things wrong often.'},
        {label:'Trained on photos from all year round', bar:91, barLabel:'Winter accuracy', caption:'It has seen varied conditions and copes much better.'}
      ], note:'Illustrative values'}},
    {t:'info', title:'After training, the model “freezes”', guide:'This explains a lot about chatbots.',
      body:'After training, the model is tested and made available to people. Usually it <b>no longer learns</b> from each conversation in real time. That\'s why it doesn\'t know what happened after the date its training stopped.<br><br>Some companies may later use conversations for future training, if your account settings allow it. That\'s why what you type matters (module 6).'},
    {t:'order', q:'Put the stages of building an AI system in order', items:['A great deal of data (examples) is collected','People label the examples','The system is trained on this data','It is tested on examples it hasn\'t seen','It is made available to users'], explain:'Everything starts with data: the more of it, and the more varied, the better. People label it (“cat”, “dog”), then the system is trained on it. Testing is done on new examples, not seen during training, to check whether it has really learned or just memorised. Only then is it made available to people.'},
    {t:'sort', q:'Good data or problematic data for a system that recognises road signs?', buckets:['👍 Good data','⚠️ Problematic data'], items:[
      {text:'Photos from every season', b:0},{text:'Only daytime photos', b:1},{text:'Photos from several countries', b:0},
      {text:'Wrongly labelled photos', b:1},{text:'Only 20 photos', b:1},{text:'Photos that include dirty or partly covered signs', b:0}
    ], explain:'A system that will work on real streets needs to have seen real situations: night, rain, snow, dirty or partly covered signs, designs from several countries. Wrongly labelled photos teach it the wrong things, and 20 photos are far too few. If it has only seen daytime photos, it may fail precisely at night, when the risk is greater.'},
    {t:'mcq', explain:'Every model has a knowledge cut-off date. It doesn\'t know what happened after that, unless the app searches the internet or you give it the text. The problem is that it often answers anyway, based on old information, without warning you. For recent laws and deadlines, check the official source.', q:'A chatbot was trained up to a certain date. You ask it about a law passed last month. What can happen?', options:['It definitely knows, because it learns every day','It may not know, or may answer with outdated information, if it doesn\'t search the internet','It always refuses to answer','It phones Parliament'], answer:1,
      feedback:['A model usually doesn\'t learn daily. It\'s “frozen” after training.','Correct. Without an internet search, it answers from what it learned before.','Sometimes it admits it doesn\'t know, but it often answers anyway.','It has no way to do that.']},
    {t:'tf', q:'A chatbot learns in real time from every conversation with you and instantly becomes smarter.', answer:false, explain:'Training a large model takes weeks or months and costs an enormous amount, so it isn\'t repeated for every conversation. During a chat, the chatbot only “remembers” what\'s in the current conversation. Some apps remember preferences between conversations, and some companies may use conversations for future training if the settings allow it, but that doesn\'t make the model smarter on the spot.'},
    {t:'recap', points:['A system learns from a great many labelled examples: guess, compare, adjust, repeat.','The quality of the data decides the quality of the result: plenty of it, correct, varied and up to date.','After training, the model is “frozen” and doesn\'t know what happened afterwards.']}
  ]},
  { id: 'm1l4', title: 'The AI that creates', steps: [
    {t:'info', title:'From “sort” to “create”', guide:'Switch between the two modes and watch the result.',
      body:'For a long time, AI mostly <b>classified</b>: spam or not, cat or dog, normal or suspicious payment. <b>Generative AI</b> does something else: it <b>produces</b> new content that didn\'t exist before.',
      visual:{type:'toggle', options:[
        {label:'AI that classifies', input:'E-mail: “You\'ve won €10,000! Click here.”', output:'Result: SPAM (98% confidence)'},
        {label:'Generative AI', input:'Request: “Write a short invitation to Monday\'s meeting.”', output:'Hello everyone! You\'re invited to the planning meeting on Monday at 10:00 in the boardroom. Please confirm your attendance by Friday.'}
      ]}},
    {t:'info', title:'The tools you\'ll come across', guide:'Tap each tool.',
      body:'There are many tools, and most have a free version with limits. The principles in this course apply to all of them.',
      visual:{type:'reveal', layout:'grid', items:[
        {icon:'💬', label:'ChatGPT', text:'The chat assistant made by OpenAI. It made generative AI popular in 2022.'},
        {icon:'💬', label:'Claude', text:'The chat assistant made by Anthropic, widely used for texts and long documents.'},
        {icon:'💬', label:'Gemini', text:'Google\'s assistant, also built into Gmail, Docs and other Google services.'},
        {icon:'🧩', label:'Copilot', text:'Microsoft\'s assistant, built into Word, Excel, Outlook and Teams.'},
        {icon:'🎨', label:'Image generators', text:'They create images from a written description. Many are built directly into the assistants above.'},
        {icon:'🎙️', label:'Transcription', text:'Turns speech into text, for example from a meeting recording.'}
      ]}},
    {t:'info', title:'Not just text', guide:'This is called “multimodal”.',
      body:'Today\'s assistants can work with several types of content. You can show them a photo of a table and ask them to turn it into Excel, upload a PDF and ask for a summary, or talk to them instead of typing.',
      visual:{type:'compare',
        left:{icon:'✅', title:'What it\'s good at', lines:['A first draft of a text','Summaries and explanations','Ideas and structures','Rewording and translation']},
        right:{icon:'⚠️', title:'Where to be careful', lines:['Figures, dates, laws (check them)','Decisions about people','Very recent information','Personal data (don\'t enter it)']}}},
    {t:'match', q:'Match each tool with what it does', pairs:[['ChatGPT, Claude, Gemini','Conversation and text'],['Copilot in Word or Excel','AI inside office apps'],['Image generator','An image from a description'],['Automatic transcription','Speech turned into text']], explain:'Chat assistants work with text, on request. Copilot and other built-in assistants work directly in your documents. Image generators turn a description into an image, and transcription turns speech into text. Many apps combine them, but the principle is the same: they take something from you and produce new content.'},
    {t:'sort', q:'A good task for generative AI, or a decision that stays with a person?', buckets:['🤖 Suitable for AI','🧑 Stays with a person'], items:[
      {text:'A first draft of an announcement', b:0},{text:'Headline ideas for a newsletter', b:0},{text:'Approving a budget', b:1},
      {text:'Summarising a long report', b:0},{text:'Signing a contract', b:1},{text:'Deciding to hire a candidate', b:1}
    ], explain:'AI is good at preparatory work: a first draft, ideas, a summary. Decisions with consequences for money, contracts or people stay with a person, because that person is accountable for them. For decisions about people, such as hiring, the AI Act imposes strict rules, which you\'ll see in module 7.'},
    {t:'mcq', explain:'A generated text can contain mistakes that are hard to spot: a misspelled name, an invented date, a rounded figure, a promise the organisation never made. In a press release, the mistake becomes public and is hard to correct. AI writes the first draft; a person checks the facts and takes responsibility for the text.', q:'Your colleague says: “I asked AI to write the press release and sent it straight to the media.” What should they have done?', options:['Nothing, that\'s fine','Read and check the text (names, dates, figures) before sending it','Asked the AI to send it by itself','Not used AI at all'], answer:1,
      feedback:['Risky. AI can invent details or change the meaning.','Exactly. AI writes the first draft; a person checks it and is accountable.','They\'d still be responsible, with even less control.','There\'s no need to give it up. There is a need to check.']},
    {t:'tf', q:'Texts created by generative AI are copied word for word from a database.', answer:false, explain:'The model generates text word by word, based on patterns learned from a vast number of texts; it doesn\'t copy a particular page. Occasionally, especially with very well-known texts, it can reproduce existing passages almost exactly. That\'s why you also check originality for public materials.'},
    {t:'recap', points:['Generative AI creates new content: text, images, sound, code.','The main tools are chat assistants and AI built into office apps.','It\'s excellent for a first draft. Checking and deciding remain up to you.']}
  ]}
  ]
},
{
  id: 'm2', title: 'How a chatbot “thinks”', zone: 'The River of Words', subtitle: 'What happens when you press Enter', color: '#12B5A6', icon: 'chat',
  lessons: [
  { id: 'm2l1', title: 'The word guesser', steps: [
    {t:'info', title:'A chatbot builds its answer word by word', guide:'Play the model yourself: choose the next word, one at a time.',
      body:'Assistants such as ChatGPT, Claude or Gemini are built on a <b>large language model</b> (<b>LLM</b>). At each step, the model calculates which words could come next and how likely each one is. It picks one, adds it, and starts again, until the answer is finished.',
      visual:{type:'nextword', start:'It\'s raining, so I\'ll grab my', end:' to the office.', note:'Illustrative probabilities', steps:[
        [{w:'umbrella',p:62},{w:'jacket',p:21},{w:'boots',p:12},{w:'sunglasses',p:1}],
        [{w:'and',p:44},{w:'before I',p:31},{w:'then',p:17},{w:'quickly and',p:8}],
        [{w:'head',p:48},{w:'set off',p:30},{w:'run',p:14},{w:'fly',p:2}]
      ]}},
    {t:'info', title:'Like your phone keyboard, but on another scale', guide:'Compare the two. The difference is size, not principle.',
      body:'Your phone keyboard also suggests the next word. Large language models do the same thing, except that they have read a huge amount of text (books, articles, web pages, code) and take into account <b>everything</b> you\'ve written, not just the last few words.',
      visual:{type:'compare',
        left:{icon:'📱', title:'Phone keyboard', lines:['Looks at the last few words','Suggests 3 short options','Learned from your texts','Can\'t write a paragraph']},
        right:{icon:'💬', title:'Large language model', lines:['Takes the whole conversation into account','Can write entire pages','Learned from huge volumes of text','Can summarise, translate, explain']}}},
    {t:'info', title:'How a model becomes an “assistant”', guide:'Tap “Next step” and go through the stages.',
      body:'A model that only completes text isn\'t yet a useful assistant. Companies take it through a few more stages so that it answers questions, follows instructions and refuses dangerous requests.',
      visual:{type:'steps', items:[
        {icon:'📚', label:'Pre-training', text:'The model reads huge amounts of text and learns to predict the next word. This is where it forms its general knowledge of language and the world.'},
        {icon:'🧑‍🏫', label:'Example conversations', text:'People write examples of good questions and answers. From them, the model learns the assistant format: to answer, not just continue the text.'},
        {icon:'👍', label:'Human feedback', text:'Reviewers compare several answers and pick the most useful and accurate one. The model is adjusted to prefer answers like that.'},
        {icon:'🛡️', label:'Safety rules', text:'The model is trained and tested to refuse dangerous requests and to be more careful with sensitive topics.'}
      ]}},
    {t:'mcq', q:'What does LLM stand for?', options:['Large Language Model','Legal Language Machine','Limited Learning Mode','Low Level Memory'], answer:0,
      feedback:['Correct. All the major chat assistants are built on this type of model.','It has nothing to do with law.','It isn\'t a “learning mode”, it\'s the type of model.','It isn\'t a type of memory.'],
      explain:'“Large” refers both to the amount of text it learned from and to the number of parameters: today\'s models have billions. “Language” means it works with text. That\'s also where its main limitation comes from: it\'s very good with words, but it doesn\'t check facts in the world.'},
    {t:'tf', q:'When a chatbot answers you, it looks up a ready-written answer in a database.', answer:false,
      explain:'The answer is generated on the spot, word by word, every time. There\'s no store of ready-made answers. That\'s why the same question can get different wording, and why, when the model doesn\'t “know”, it can produce a plausible but invented answer. Some apps can search the internet, but even then the final answer is generated by the model.'},
    {t:'order', q:'Put the stages that turn a model into an assistant in order', items:['Pre-training on huge amounts of text','Learning from examples of good conversations','Adjustment based on human feedback','Testing and safety rules'],
      explain:'First, the model forms its general knowledge by reading a great deal of text. Then it learns the assistant format from examples written by people. Reviewer feedback makes it more useful and more careful, and safety tests check that it refuses dangerous requests. None of these stages, however, guarantees that it won\'t make mistakes.'},
    {t:'recap', points:['A chatbot builds its answer word by word, choosing likely continuations.','It learned from huge volumes of text, then was adjusted to behave like an assistant.','The answer is generated on the spot, not looked up in a database.']}
  ]},
  { id: 'm2l2', title: 'What it knows and what it doesn\'t', steps: [
    {t:'info', title:'The knowledge cut-off date', guide:'Look at the difference between the two situations.',
      body:'The model learned from texts written up to a certain date, called the <b>knowledge cut-off date</b>. It doesn\'t know what happened after that, <b>unless</b> the app can search the internet or you give it the information.',
      visual:{type:'compare',
        left:{icon:'🧊', title:'Without internet search', lines:['Answers from what it learned','Doesn\'t know the latest news','May give outdated information','Often doesn\'t warn you']},
        right:{icon:'🌐', title:'With internet search', lines:['Looks up current pages','Can show you its sources','Can still misinterpret them','You open the sources and check']}}},
    {t:'info', title:'A real example: the VAT rate', guide:'Switch between the versions and read the answers.',
      body:'In Romania, the standard VAT rate went up from 19% to 21% on 1 August 2025. A model trained before this change may answer with the old figure, in a perfectly confident tone. The same thing happens in any country whenever a tax rate or a legal deadline changes.',
      visual:{type:'toggle', options:[
        {label:'Model without search', input:'What is the standard VAT rate in Romania?', output:'The standard VAT rate in Romania is 19%. Reduced rates of 9% and 5% apply to certain goods and services.'},
        {label:'Model with search', input:'What is the standard VAT rate in Romania?', output:'According to the sources I found, the standard rate was raised to 21% from 1 August 2025, and the reduced rates were merged into a single 11% rate. I recommend checking the official tax authority website in case anything has changed since.'}
      ]}},
    {t:'info', title:'It knows texts, not reality', guide:'This is the key to using it properly.',
      body:'The model knows very well <b>how people talk</b> about a topic, but it doesn\'t check facts in the world. It can explain brilliantly what VAT is and how it works, but it can get the exact figure or a deadline wrong if the law has changed.<br><br>The simplest solution: <b>give it the source yourself</b>. If you paste the current text of a law or upload the document, the model works with the correct information.',
      visual:{type:'compare',
        left:{icon:'💭', title:'You ask it “from memory”', lines:['Answers from what it learned','May mix up old versions','May invent details']},
        right:{icon:'📄', title:'You give it the document', lines:['Works with the current text','Can quote from it','You still check the essentials']}}},
    {t:'mcq', q:'You want to find out a tax rate that applies this year. What\'s the safest approach?', options:['Ask the chatbot and take the answer as it is','Ask the chatbot, then check the official website (e.g. the tax authority)','Ask three times and pick the most frequent answer','Don\'t use AI for anything to do with tax'], answer:1,
      feedback:['Risky. The model may answer with an outdated rate without warning you.','Exactly. AI helps you understand; the official source confirms the figure.','If the model learned the old figure, it will repeat it three times.','There\'s no need to give it up. AI explains concepts very well.'],
      explain:'Use AI for what it does well: it explains concepts, helps you understand a calculation and tells you which questions to ask. Figures, deadlines and rates, which change by law, you confirm in the official source. The VAT example shows how easily a model falls behind.'},
    {t:'sort', q:'Can it answer from what it learned, or does it need current information?', buckets:['🧠 Can answer from what it learned','🌐 Needs current information'], items:[
      {text:'What VAT is', b:0},{text:'Today\'s euro exchange rate', b:1},{text:'How to write a formal request', b:0},
      {text:'Last night\'s match result', b:1},{text:'What “participatory budgeting” means', b:0},{text:'An office\'s opening hours today', b:1}
    ], explain:'Stable knowledge (definitions, explanations, wording) is the model\'s strong point. Anything that changes often (prices, exchange rates, results, opening hours, recent laws) requires an internet search or a source you provide. And even then, you check the figure in the original source.'},
    {t:'tf', q:'If you give the chatbot a document, it can work with the information in it, even if it\'s newer than its knowledge cut-off date.', answer:true,
      explain:'Whatever you put into the conversation becomes working material for the model, regardless of when it was trained. That\'s why you can summarise or analyse recent documents. There is still a risk that the model mixes the document\'s information with what it “knew” before, so you can ask it explicitly to use only the document.'},
    {t:'recap', points:['Every model has a knowledge cut-off date and may answer with outdated information.','The model knows how people talk about a topic, but it doesn\'t check the facts.','The best protection: give it the source yourself, or check the official source.']}
  ]},
  { id: 'm2l3', title: 'Tokens and conversation memory', steps: [
    {t:'info', title:'The model reads “chunks”, not words', guide:'Type any sentence in the box below.',
      body:'The model doesn\'t work directly with letters or whole words, but with <b>tokens</b>: chunks of text, usually short words or parts of words. Long words, and words in languages other than English, are often cut into several pieces. Chatbot length limits and prices for businesses are measured in tokens too.',
      visual:{type:'tokens', text:'Artificial intelligence helps us at the office.', note:'Illustrative split. Each model has its own way of cutting up text.'}},
    {t:'info', title:'The context window: the model\'s desk', guide:'Move the slider and watch how full the desk gets.',
      body:'The chatbot “remembers” the current conversation in an area called the <b>context window</b>. It\'s like a desk holding every page of the discussion: your questions, its answers, the documents you uploaded. The desk is large, but not infinite.',
      visual:{type:'slider', label:'How long is the conversation?', barLabel:'Window used', note:'Illustrative values', stops:[
        {label:'10 messages', bar:6, caption:'Everything fits easily. The model sees the whole discussion.'},
        {label:'100 messages', bar:35, caption:'It still fits, but details mentioned long ago may get less attention.'},
        {label:'+ a report', bar:70, caption:'Long documents take up a lot of space. The model may more easily skip a detail in the middle.'},
        {label:'Very long', bar:100, caption:'The desk is full. The app may summarise or ignore the start of the conversation, and early instructions may get lost.'}
      ]}},
    {t:'info', title:'New conversation, blank page', guide:'A simple habit that greatly improves the answers.',
      body:'As a rule, a new conversation knows nothing about previous ones. Some apps have a “memory” feature that keeps preferences, but don\'t rely on it for important details.<br><br>For a new topic, open a new conversation. If a conversation has grown long and the model seems to forget your instructions, ask it for a summary, start a new one and paste the summary at the beginning.',
      visual:{type:'compare',
        left:{icon:'🗃️', title:'One conversation for everything', lines:['Topics get mixed up','Old instructions get lost','Muddled answers']},
        right:{icon:'🗂️', title:'One conversation per topic', lines:['Clean context','Instructions stay clear','More precise answers']}}},
    {t:'mcq', q:'What is a “token”?', options:['A small chunk of text (a word or part of a word)','An access password','A virtual coin','A type of virus'], answer:0,
      feedback:['Correct. Models work with tokens, not letters or pages.','It has nothing to do with account security.','In other contexts, “token” can mean that, but not here.','It has nothing to do with viruses.'],
      explain:'Tokens are the unit of measurement for models: the context window, length limits and costs for businesses are all counted in tokens. Languages other than English, such as Romanian with its diacritics and long words, usually need more tokens for the same text.'},
    {t:'mcq', q:'You\'re in a very long conversation, and the chatbot seems to have forgotten your instructions from the start. What do you do?', options:['Type more forcefully, in capitals','Ask for a summary, open a new conversation and start from it','Argue with it','Give up on AI'], answer:1,
      feedback:['Capitals don\'t bring back information lost from the context window.','Exactly. You start clean, with the important instructions in view.','That doesn\'t help. It\'s not a matter of attitude, but of space.','There\'s no need. The problem has a simple solution.'],
      explain:'When a conversation exceeds what fits comfortably in the context window, details from the beginning get less attention or are dropped. A summary of your instructions, placed at the start of a new conversation, brings everything back to the centre of the model\'s attention.'},
    {t:'tf', q:'It\'s a good idea to use the same conversation, for months on end, for every topic.', answer:false,
      explain:'A very long, mixed conversation fills the context window with information unrelated to your current question. The model may confuse instructions or pick up a tone or format from an old discussion. One conversation per topic gives clearer answers.'},
    {t:'recap', points:['The model reads text in chunks called tokens.','The context window is the conversation\'s “desk”: large, but not infinite.','A new topic deserves a new conversation, and you repeat the important instructions.']}
  ]},
  { id: 'm2l4', title: 'Why it never answers the same way twice', steps: [
    {t:'info', title:'Same question, different wording', guide:'Switch between three versions given for the same request.',
      body:'For each word, the model has several possible options and chooses among the likely ones, with a degree of variation. That\'s why the same request gets slightly different wording each time. It\'s normal and even useful: you can always ask for “another version”.',
      visual:{type:'toggle', options:[
        {label:'Version 1', input:'Write a sentence inviting people to Monday\'s meeting.', output:'You are invited to the planning meeting on Monday at 10:00 in the boardroom.'},
        {label:'Version 2', input:'Write a sentence inviting people to Monday\'s meeting.', output:'We look forward to seeing you on Monday from 10:00 in the boardroom for the planning meeting.'},
        {label:'Version 3', input:'Write a sentence inviting people to Monday\'s meeting.', output:'On Monday at 10:00 we\'ll meet in the boardroom for the planning meeting. Please confirm your attendance.'}
      ]}},
    {t:'info', title:'“Temperature”: between precise and creative', guide:'Move the slider and read what changes.',
      body:'The degree of variation is called <b>temperature</b>. In everyday apps you don\'t set it yourself, but you can influence it through what you ask: “be concise and exact” or “give me unusual ideas”.',
      visual:{type:'slider', label:'How much variation?', barLabel:'Variation', stops:[
        {label:'Low', bar:15, caption:'Predictable answers that stay similar from one attempt to the next. Suits summaries, definitions, formulas.'},
        {label:'Medium', bar:50, caption:'A balance between clarity and natural style. Suits e-mails and explanations.'},
        {label:'High', bar:90, caption:'Surprising ideas, unusual wording, but also a higher risk of mistakes. Suits brainstorming, slogans, headlines.'}
      ]}},
    {t:'info', title:'A checking trick', guide:'Use it when you\'re not sure about a fact.',
      body:'Variation has a useful side too. If you ask twice, in separate conversations, about a <b>fact</b> (a date, a law number, a figure) and get different answers, that\'s a clear sign the model doesn\'t really “know”. Then you check the official source.<br><br>Beware of the reverse: getting the same answer twice is still no guarantee. A model can repeat the same mistake, especially if it learned outdated information.'},
    {t:'tf', q:'If you get two different answers to the same question, the chatbot is broken.', answer:false,
      explain:'Variation is part of how the model works: at each step it chooses among several likely continuations. With texts (e-mails, announcements) it\'s actually useful, because you can pick the version you like. Only with facts (dates, figures, laws) are different answers a signal to check.'},
    {t:'mcq', q:'You ask in two separate conversations what year a law was passed, and get two different years. What does that mean?', options:['One of the answers is definitely correct, so I\'ll take the first','The model isn\'t sure, so I check the official source','The law was passed twice','I should ask once more and go with the majority'], answer:1,
      feedback:['You have no way of knowing which is correct. Maybe neither.','Exactly. Different answers about a fact are a warning sign.','Unlikely. It\'s more likely the model is confused.','A “vote” doesn\'t turn a guess into a fact.'],
      explain:'For precise facts, the model doesn\'t consult an archive; it generates what seems plausible. When plausibility is split between several options, you get different answers. The official source (for example, the national legislation portal) settles the question in a few minutes.'},
    {t:'match', q:'Recap: match each term with its explanation', pairs:[['LLM','Large language model'],['Context window','The memory of the current conversation'],['Cut-off date','The point up to which it learned'],['Temperature','How much variation the answer has']],
      explain:'You now have the basic vocabulary of chatbots. These four ideas explain almost every “odd” behaviour you\'ll come across: outdated information, forgotten instructions and answers that differ from one attempt to the next.'},
    {t:'recap', points:['Varied answers are normal and useful for texts.','Temperature describes how predictable or creative the answer is.','Different answers about the same fact mean: check the official source.']}
  ]}
  ]
},
{
  id: 'm3', title: 'Your first prompt', zone: 'The Bridge of Prompts', subtitle: 'How to ask so you get what you want', color: '#1F8CC9', icon: 'pen',
  lessons: [
  { id: 'm3l1', title: 'What a prompt is', steps: [
    {t:'info', title:'Your message makes the difference', guide:'Switch between the weak prompt and the good one and compare the results.',
      body:'The <b>prompt</b> is the message you write to the AI. The golden rule: write to it as you would to a very smart new colleague who knows nothing about you, your organisation or your situation. Anything you don\'t tell it, it will guess, and guessing leads to generic texts.',
      visual:{type:'toggle', options:[
        {label:'Vague prompt', input:'Write an e-mail to the supplier.', output:'Dear Supplier, I am writing regarding our collaboration. Please contact me to discuss the details. Kind regards, [Your name]'},
        {label:'Clear prompt', input:'Write a polite e-mail to our paper supplier asking to postpone Thursday\'s delivery by one week because of our annual stocktake. Friendly tone, 100 words maximum.', output:'Hello, thank you for your continued service. Because of our annual stocktake, we would like to ask you to postpone the delivery scheduled for this Thursday by one week, to the following Thursday. We apologise for the change and are happy to provide any further details. Kind regards,'}
      ]}},
    {t:'info', title:'What the AI doesn\'t know about you', guide:'Tap each item. You can include all of them in your prompt.',
      body:'The AI can\'t see your situation. The more of this information you give it, the better the answer fits the first time.',
      visual:{type:'reveal', layout:'grid', items:[
        {icon:'🧑', label:'Who you are', text:'Your role changes the tone: an answer for a head teacher differs from one for an accountant.'},
        {icon:'👥', label:'Who the text is for', text:'Citizens, colleagues, management, customers? The audience decides the level of detail and the language.'},
        {icon:'🎯', label:'The purpose', text:'Do you want to inform, persuade, ask for something, decline politely? Say so directly.'},
        {icon:'🗣️', label:'The tone', text:'Formal, friendly, firm, warm? Without guidance, the AI picks an “average” tone, often too formal.'},
        {icon:'📏', label:'The length', text:'“100 words maximum”, “3 bullet points”, “one page”. Otherwise the answer is usually longer than you need.'},
        {icon:'📎', label:'What happened before', text:'The background: the e-mail you\'re replying to, what was discussed, what has already been promised.'}
      ]}},
    {t:'info', title:'Myths about prompts', guide:'The good news: you don\'t need tricks.',
      body:'Lots of “magic formulas” circulate online. With today\'s assistants, what matters most is clarity: you write naturally, in your own language, as if you were explaining to a person.',
      visual:{type:'compare',
        left:{icon:'🪄', title:'Myths', lines:['It must be written in English','There are magic words','The shorter, the better','You have to be a programmer']},
        right:{icon:'✅', title:'What actually matters', lines:['The context of the situation','A clear task','The audience and purpose','The format you want']}}},
    {t:'mcq', q:'Which prompt will give a better result?', options:['“Write an announcement.”','“Write an 80-word announcement for the council website about the closure of Liberty Street on 12 May, from 8:00 to 16:00, for sewer works. Neutral tone, include the diversion route.”','“Announcement street closed urgent.”','“Please, write something good.”'], answer:1,
      feedback:['Too vague. The AI will invent the details or write a generic text.','Exactly. It contains the facts, the audience, the tone, the length and what must be included.','It has a few keywords, but the date, time, reason and diversion are missing.','Politeness doesn\'t replace information.'],
      explain:'A good prompt gives the AI the concrete facts (what, where, when, why) and tells it what the result should look like (length, tone, content). If the facts are missing, the model either invents them or writes a generic text you\'ll have to redo.'},
    {t:'spot', q:'Tap the words that are too vague in this prompt', segments:['Do me ', {p:'a report', hit:true}, ' that\'s ', {p:'good', hit:true}, ' about ', {p:'the situation', hit:true}, ', ', {p:'by 12:00 tomorrow', hit:false}, ', ', {p:'in Word format', hit:false}, '.'],
      explain:'“A report” doesn\'t say what kind or how long. “Good” doesn\'t say for whom or by what standard. “The situation” doesn\'t say what it\'s about. The deadline and the format, on the other hand, are clear. A better prompt: “Write a 2-page report for management on the status of project X, covering achievements, delays and risks.”'},
    {t:'tf', q:'For it to work well, the prompt must be written in English.', answer:false,
      explain:'The major assistants understand many languages very well and reply naturally in them, whether that\'s English, Romanian, French or German. English may help only in rare cases, for example with very specialised technical terms. More important than the language is that your message is clear and complete.'},
    {t:'recap', points:['The prompt is your message to the AI: write to it as to a new colleague who has no context.','Say who you are, who the text is for, the purpose, the tone and the length.','You don\'t need magic formulas, you need clarity.']}
  ]},
  { id: 'm3l2', title: 'The 4-ingredient recipe', steps: [
    {t:'info', title:'Role, context, task, format', guide:'Tap each ingredient.',
      body:'A good prompt usually has four ingredients. You don\'t have to use all of them every time, but the more important the task, the more they matter.',
      visual:{type:'reveal', layout:'grid', items:[
        {icon:'🎭', label:'Role', text:'Who the AI should be: “You are a public communication specialist.” The role changes its vocabulary and level of detail.'},
        {icon:'🧭', label:'Context', text:'The situation, audience and purpose: “The council is running a public consultation on a new park. The audience is the neighbourhood\'s residents.”'},
        {icon:'🛠️', label:'Task', text:'What to do, with a clear verb: “Write the announcement for the website.” A precise verb (write, summarise, compare, correct) is worth a lot.'},
        {icon:'📐', label:'Format', text:'What the result looks like: “150 words maximum, with a heading and 3 short paragraphs.” It saves you rearranging things.'}
      ]}},
    {t:'info', title:'A prompt built step by step', guide:'Tap “Next step” and watch it come together.',
      body:'Here\'s what a complete prompt looks like, adding one ingredient at a time. Each sentence takes one guess off the AI\'s shoulders.',
      visual:{type:'steps', items:[
        {icon:'🎭', label:'Role', text:'“You are a lower-secondary maths teacher, experienced at explaining things in a way children understand.”'},
        {icon:'🧭', label:'Context', text:'“My pupils, aged 11–12, struggle with fractions and get bored with abstract exercises.”'},
        {icon:'🛠️', label:'Task', text:'“Suggest 5 fraction exercises from everyday life: shopping, recipes, sport.”'},
        {icon:'📐', label:'Format', text:'“Put them in a table with three columns: the exercise, the solution, the common mistake.”'}
      ]}},
    {t:'info', title:'Extra ingredients', guide:'For important tasks, add these too.',
      body:'Besides the four ingredients, these help a lot: <b>an example</b> of a text you like, <b>restrictions</b> (“no legal terms”, “don\'t promise deadlines”) and <b>what to avoid</b> (“don\'t use superlatives”).',
      visual:{type:'compare',
        left:{icon:'📝', title:'Basic prompt', lines:['Role','Context','Task','Format']},
        right:{icon:'🧩', title:'Complete prompt', lines:['Everything on the left','An example of the style','Clear restrictions','What to avoid']}}},
    {t:'match', q:'Match each ingredient with its example', pairs:[['Role','“You are an HR specialist.”'],['Context','“We\'re hiring an accountant for a small firm.”'],['Task','“Write the job advert.”'],['Format','“200 words maximum, with responsibilities and benefits as bullet lists.”']],
      explain:'The role says who is speaking, the context says what is happening and for whom, the task says what needs doing, and the format says what the result looks like. Once you recognise them, you can quickly “repair” any prompt that gives poor results.'},
    {t:'sort', q:'Which ingredient does each piece of the prompt belong to?', buckets:['🎭 Role','🧭 Context','🛠️ Task','📐 Format'], items:[
      {text:'“You are a career adviser.”', b:0},{text:'“The client is 45 and wants a career change.”', b:1},
      {text:'“Suggest three career directions.”', b:2},{text:'“As a table of pros and cons.”', b:3},
      {text:'“The audience has no background in economics.”', b:1},{text:'“200 words maximum.”', b:3}
    ], explain:'Some pieces seem to fit in more than one place, but the key question helps: does it describe who is speaking (role), the situation (context), what needs doing (task) or what the result looks like (format)? For example, “the audience has no background in economics” describes the situation, so it\'s context.'},
    {t:'mcq', q:'What\'s most missing from the prompt “You are a lawyer. Write a summary.”?', options:['The role','The context: a summary of what, for whom and for what purpose','Nothing, it\'s complete','Emojis'], answer:1,
      feedback:['The role is there: “You are a lawyer.”','Exactly. Without context, the AI doesn\'t know what to summarise, for whom or why.','It has a role and a task, but it\'s missing the context and the format.','They don\'t matter at all.'],
      explain:'A role and a task on their own leave the AI to guess everything else. A summary for management looks completely different from one for citizens or for a new colleague. Add which document it is, who the summary is for and how long it should be.'},
    {t:'recap', points:['The four ingredients: role, context, task, format.','For important tasks, add an example, restrictions and what to avoid.','When a result is poor, check which ingredient is missing.']}
  ]},
  { id: 'm3l3', title: 'Fix the prompt', steps: [
    {t:'info', title:'The most common mistakes', guide:'Tap each mistake to see how to fix it.',
      body:'Most poor results come from a handful of recurring mistakes. The good news is that each one has a simple fix.',
      visual:{type:'reveal', layout:'grid', items:[
        {icon:'🌫️', label:'Too vague', text:'“Help me with a report.” Fix: say which report, for whom, how long and what it must contain.'},
        {icon:'👤', label:'No audience', text:'You don\'t say who the text is for. Fix: “for citizens with no legal knowledge” or “for management, very concise”.'},
        {icon:'📏', label:'No length', text:'You get three pages when you wanted three lines. Fix: “100 words maximum” or “5 bullet points”.'},
        {icon:'🧶', label:'Too much at once', text:'You ask for an analysis, a summary, an e-mail and a presentation in one message. Fix: split it into steps, one message each.'}
      ]}},
    {t:'info', title:'Before and after', guide:'Switch between the versions.',
      body:'Here\'s the same topic with a vague prompt and with a fixed one. The difference in quality comes almost entirely from the information added.',
      visual:{type:'toggle', options:[
        {label:'Before', input:'Make me a presentation about AI.', output:'1. What is AI 2. History of AI 3. Types of AI 4. Applications 5. The future of AI 6. Conclusions'},
        {label:'After', input:'Outline a 10-minute presentation about AI for my colleagues in accounting, who have never used it. 6 slides, each with a title and 3 points, using examples from their work.', output:'1. What AI can do for an accountant (3 examples from the office). 2. How to ask a good question. 3. Demo: summarising a tax law. 4. Where it goes wrong: figures and deadlines. 5. Data you never enter. 6. First steps for tomorrow.'}
      ]}},
    {t:'info', title:'Show an example and split the task', guide:'Two techniques that solve a lot of problems.',
      body:'<b>Show an example.</b> If you have a text whose style you like, add it: “Write in the style of this example: …”. A good example is worth ten explanations.<br><br><b>Split the task.</b> A big task gives better results in steps: first the outline, then each section, then the review.',
      visual:{type:'compare',
        left:{icon:'📦', title:'Everything in one message', lines:['A long, superficial result','Hard to correct','Mistakes get mixed in']},
        right:{icon:'🪜', title:'Step by step', lines:['You approve the outline first','You correct each part','A more careful result']}}},
    {t:'mcq', q:'Which information is most missing?', context:{label:'Original prompt', text:'Write something for Facebook about our event.'}, options:['The event details: what, when, where, for whom','The AI\'s favourite colour','The name of the app being used','Nothing, the AI will guess them'], answer:0,
      feedback:['Exactly. Without facts, the AI invents things or writes something generic.','That has nothing to do with it.','It doesn\'t affect the result.','That\'s exactly the problem: it will guess them, often wrongly.'],
      explain:'Without the event details, the model has two options: write a text so generic it says nothing, or invent plausible details (a date, a time, a venue) that look real. The second is more dangerous, because it might end up being published.'},
    {t:'order', q:'Put the steps for a long report worked on with AI in order', items:['Ask for the report outline and approve it','Ask for the first section and correct it','Continue section by section','Ask for a review of the whole text','Check the facts and figures yourself'],
      explain:'Approving the outline at the start saves you big rewrites: if the plan is wrong, the whole text comes out wrong. Then you work in pieces, where mistakes are easy to see. At the end, the review ensures consistency, and checking the facts always stays with you.'},
    {t:'tf', q:'If you show the AI an example text, you help it understand the style you want.', answer:true,
      explain:'Examples are one of the most effective techniques: the model picks up the tone, sentence length, structure and even typical phrasing. Just make sure the example contains no personal or confidential data, and say clearly if you only want the style, not the content.'},
    {t:'recap', points:['Typical mistakes: a vague prompt, no audience, no length, too much at once.','An example of the style is worth ten explanations.','Big tasks are done in steps: outline, sections, review, fact-check.']}
  ]},
  { id: 'm3l4', title: 'A conversation, not a single message', steps: [
    {t:'info', title:'The first answer is a draft', guide:'Go round the cycle of a working session.',
      body:'People who use AI well don\'t stop at the first answer. They treat it as a draft and continue the conversation with specific requests.',
      visual:{type:'steps', cycle:true, items:[
        {icon:'✍️', label:'Ask', text:'Write your prompt with context, task and format.'},
        {icon:'📄', label:'Get the draft', text:'Read it critically: what\'s good, what\'s missing, what\'s too much.'},
        {icon:'🔧', label:'Adjust', text:'Ask for specific changes: “shorter”, “more formal”, “add an example”.'},
        {icon:'🔍', label:'Check', text:'Check the facts and finalise the text yourself. If needed, go round again.'}
      ]}},
    {t:'info', title:'Follow-ups that work wonders', guide:'Tap each follow-up. You can use them any time.',
      body:'A few follow-up lines greatly improve the result. You can copy them as they are.',
      visual:{type:'reveal', layout:'grid', items:[
        {icon:'❓', label:'“Ask me questions”', text:'“Before you answer, ask me the questions you need to do this well.” The AI shows you what information is missing.'},
        {icon:'🔀', label:'“Give me 3 versions”', text:'“Suggest three versions with different tones.” You pick what you like and ask it to combine the best parts.'},
        {icon:'🧐', label:'“Critique your answer”', text:'“What\'s missing from this text? What might a citizen misunderstand?” You get a second look.'},
        {icon:'✂️', label:'“Cut it in half”', text:'“Keep the ideas, but halve the length and remove the technical terms.” A specific request gets a specific fix.'}
      ]}},
    {t:'info', title:'Keep the prompts that work', guide:'A habit that saves you time every week.',
      body:'When a prompt gives you a very good result, save it in a document: it\'s a <b>template</b> you can reuse, changing only the details. Many apps also let you save permanent instructions (for example, “always answer me concisely, in British English”), so you don\'t have to repeat them in every conversation.'},
    {t:'mcq', q:'The answer is good, but too long. What do you write?', options:['“That\'s not right.”','“Keep the ideas, but cut the text in half and remove the technical terms.”','Delete everything and start over','“Try again.”'], answer:1,
      feedback:['The AI doesn\'t know what exactly isn\'t right and will change things at random.','Exactly. A specific request gets a specific fix.','You lose what was good in the first version.','You\'ll get another version, but not necessarily a shorter one.'],
      explain:'The more precisely you say what you want changed (length, tone, terms, structure), the more the model keeps what was good and changes only what\'s needed. Vague requests (“try again”) produce random variations.'},
    {t:'match', q:'Match each follow-up with its effect', pairs:[['“Ask me questions before you answer.”','You find out what\'s missing'],['“Give me 3 versions.”','You can choose and combine'],['“What\'s missing from the text?”','You get a self-critique'],['“Cut it in half.”','You get a more concise text']],
      explain:'These four follow-ups cover most situations. Used in turn, they turn an average draft into a good text in two or three messages. They\'re worth keeping to hand, for example on a sticky note by your monitor.'},
    {t:'tf', q:'For a complex task, it\'s useful to ask the AI to ask you questions before it starts.', answer:true,
      explain:'With complex tasks it\'s easy to forget an important piece of information. When the AI asks you questions, you immediately see what\'s missing: the audience, the deadline, the constraints. You answer once, and the first draft comes out much closer to what you need.'},
    {t:'recap', points:['The first answer is a draft: read it critically and ask for specific adjustments.','Useful follow-ups: “ask me questions”, “give me 3 versions”, “what\'s missing?”.','Save the prompts that work as templates.']}
  ]}
  ]
},
{
  id: 'm4', title: 'AI at work', zone: 'The Working Village', subtitle: 'E-mails, documents, spreadsheets, ideas', color: '#FF8A3D', icon: 'briefcase',
  lessons: [
  { id: 'm4l1', title: 'E-mails and texts', steps: [
    {t:'info', title:'A first draft in seconds', guide:'Switch and see how AI changes the tone of an e-mail.',
      body:'AI is excellent at the first draft of a text: e-mails, official letters, announcements, replies to complaints. <b>You bring the facts and the decision; it brings the wording.</b> It\'s just as useful when you\'ve already written something and want to change the tone or fix mistakes.',
      visual:{type:'toggle', options:[
        {label:'Your e-mail', input:'Rewrite this calmly and cooperatively, keeping the request: “You STILL haven\'t sent the figures! I\'ve asked three times. I want the data today.”', output:'Hi, I\'m following up on the figures I asked for last week. I need them for tomorrow\'s report. Could you send them to me today, by 16:00? If anything is getting in the way, let me know and we\'ll find a solution together. Thank you!'},
        {label:'Plain language', input:'Rewrite this for citizens, in plain language: “The applicant is obliged to submit the documentation within the statutory time limit.”', output:'Please submit all the documents by the deadline set by law. If you\'re not sure which documents are needed, you can contact us.'}
      ]}},
    {t:'info', title:'You remain the author', guide:'Tap each item to check.',
      body:'Always read the text before you send it. AI may add, on its own initiative, a deadline, an amount or a commitment you never made, simply because it “sounds right” in that kind of text.',
      visual:{type:'reveal', layout:'grid', items:[
        {icon:'🧑', label:'Names', text:'Names of people and organisations, spelled correctly and in full.'},
        {icon:'📅', label:'Dates and deadlines', text:'Dates, times and deadlines must be exactly the real ones, not the “plausible” ones.'},
        {icon:'💰', label:'Amounts', text:'Check every figure or amount against your own source.'},
        {icon:'🤝', label:'Promises', text:'AI may promise a “full refund” or “a solution within 24 hours”. Keep only what you can deliver.'},
        {icon:'🎭', label:'Tone', text:'Does the tone suit the relationship? An overly formal e-mail to a colleague sounds cold.'},
        {icon:'📬', label:'Recipient', text:'Is the text right for the person receiving it? Make sure you don\'t send an internal reply to a member of the public by mistake.'}
      ]}},
    {t:'info', title:'And for your own paperwork', guide:'Switch between the three situations.',
      body:'The same rules work at home, for the paperwork everyone puts off. <b>You provide the facts, the AI puts them into shape</b>, and anything to do with the law or deadlines you check at the source.',
      visual:{type:'toggle', options:[
        {label:'Parking fine', input:'Help me write an appeal against a parking fine. The facts: I got a fine on 3 March on X Street, even though I had a paid ticket valid until 14:00, and the fine was issued at 13:20. I have a photo of the ticket. Write clearly and politely, without inventing legal grounds.', output:'I, [name], wish to appeal against penalty notice no. [number] of 3 March, issued for unpaid parking on X Street. At the time of the notice, 13:20, I had a paid parking ticket valid until 14:00, a copy of which I attach. I request that the penalty notice be cancelled. [Check: where to send the appeal and the deadline, as stated on the notice.]'},
        {label:'Tax letter', input:'Explain to me in plain language what the text below says and what exactly I need to do. I\'ve removed my name and ID number. [text of the decision]', output:'In short: the tax office has calculated an amount you owe for last year, based on the income you declared. What you need to do: 1) check that the income in the decision matches your real income; 2) pay by the deadline stated in the decision; 3) if you disagree, the decision explains how and within what time you can appeal. For exact amounts and deadlines, look at the document, not my summary.'},
        {label:'CV', input:'Turn my notes into a one-page CV for an administrative assistant job. Notes: 6 years on hotel reception, intermediate Excel, good English, organised events for 100 people. Don\'t add anything I haven\'t told you.', output:'Profile: 6 years of reception experience, used to a busy schedule and to dealing with all kinds of people. Experience: receptionist, [hotel name], [years]; organised events for up to 100 people. Skills: Microsoft Excel (intermediate), English (good). [Fill in the hotel name and exact years.]'}
      ]}},
    {t:'mcq', q:'You want AI to explain a letter you received from the tax office. What do you do before pasting the text?', options:['Paste it in full, it\'s my document','Remove my name, ID number, address and account numbers','Ask the chatbot not to keep it','Nothing, the tax office is a public institution'], answer:1,
      feedback:['It\'s your document, but your identifying data still goes off to an external server.','Exactly. For the explanation, the text matters, not who you are.','A request in the conversation doesn\'t change how the provider stores data.','The institution is public; your data in the letter isn\'t.'],
      explain:'For AI to explain a decision, a contract or an invoice, it doesn\'t need to know who you are. Remove the details that identify you first, then ask for the explanation. You\'ll find more on this in the module “Your data and safety”.'},
    {t:'info', title:'Other writing jobs', guide:'All of these take a few seconds.',
      body:'Besides drafting, AI helps you with: <b>proofreading</b> (grammar, spelling, punctuation), <b>translation</b> (which you check if it\'s official), <b>simplifying</b> for the public, <b>adapting</b> for different channels (the same announcement for the website, Facebook and SMS) and <b>summarising</b> a long e-mail thread.'},
    {t:'spot', q:'An AI-generated e-mail. Tap what needs checking before you send it', segments:[{p:'Dear Mr Johnson', hit:true}, ', thank you for your message. ', {p:'We confirm a full refund of the amount', hit:true}, ' ', {p:'within 5 working days', hit:true}, '. ', {p:'Thank you for your patience', hit:false}, '. ', {p:'Kind regards', hit:false}, '.'],
      explain:'The recipient\'s name may be wrong or may belong to someone else. A “full refund” is a promise with financial consequences, and “5 working days” is a deadline the AI may have made up because it sounds natural. The polite phrases don\'t need checking.'},
    {t:'mcq', q:'Which request is more useful for replying to a complaint?', options:['“Reply to the complaint.”','“Write an empathetic reply to the complaint below. Acknowledge the delay, briefly explain the cause (a technical fault) and offer free delivery next time. 150 words maximum. Don\'t promise any other compensation.”','“Write something nice.”','“Apologise.”'], answer:1,
      feedback:['Too vague. The AI may promise things you don\'t offer.','Exactly. It contains the facts, the solution, the tone, the length and a clear limit.','It doesn\'t say what the reply must contain.','An apology alone doesn\'t solve the customer\'s problem.'],
      explain:'Notice the last sentence: “Don\'t promise any other compensation.” Restrictions are as important as instructions, because AI tends to be very accommodating and may offer, on its own initiative, discounts or compensation the organisation doesn\'t stand behind.'},
    {t:'tf', q:'If the prompt was good, you can send the AI-generated e-mail without reading it.', answer:false,
      explain:'A good prompt reduces mistakes, but doesn\'t eliminate them. The model may change a name, round a figure or add a promise. The e-mail goes out in your name or your organisation\'s, so you read it in full before sending, especially when it contains dates, amounts or commitments.'},
    {t:'recap', points:['AI writes the first draft, changes the tone and simplifies the language.','Always check: names, dates, amounts, promises, tone, recipient.','Restrictions in the prompt (“don\'t promise…”) are as important as instructions.']}
  ]},
  { id: 'm4l2', title: 'Summaries and long documents', steps: [
    {t:'info', title:'Read faster without missing the essentials', guide:'Go through the workflow for a long document.',
      body:'You can upload a document (PDF, Word) or paste a text and ask for a summary, the main ideas, the deadlines or the obligations. You save a lot of time on reports, regulations, legislation or minutes, provided you work methodically.',
      visual:{type:'steps', items:[
        {icon:'📤', label:'Upload', text:'Upload the document, after making sure it contains nothing that isn\'t allowed to leave the organisation.'},
        {icon:'🎯', label:'Ask precisely', text:'Not just “summarise”, but “summarise for new staff, with their deadlines and obligations listed separately”.'},
        {icon:'📍', label:'Ask for references', text:'“For each point, give the section or page.” That way you can check quickly.'},
        {icon:'🔍', label:'Check', text:'Open the document at the key points and confirm the summary says the same thing.'}
      ]}},
    {t:'info', title:'Good questions to ask about a document', guide:'Tap each question.',
      body:'Instead of a general summary, ask precise questions. You get exactly what you need.',
      visual:{type:'reveal', layout:'grid', items:[
        {icon:'📅', label:'Deadlines', text:'“What deadlines appear in the document, and who has to meet them?”'},
        {icon:'📋', label:'Obligations', text:'“What obligations does an ordinary employee have under this regulation?”'},
        {icon:'🔄', label:'Changes', text:'“What has changed compared with the previous version?” (upload both)'},
        {icon:'❔', label:'Ambiguities', text:'“Which wording is ambiguous or could be read in more than one way?”'},
        {icon:'🧒', label:'In plain terms', text:'“Explain section 3 for someone with no legal background.”'},
        {icon:'📊', label:'Table', text:'“Put the main requirements in a table: requirement, person responsible, deadline.”'}
      ]}},
    {t:'info', title:'Where a summary can go wrong', guide:'Knowing this tells you what to check.',
      body:'A summary may leave out an important <b>exception</b> (“except where…”), may state something <b>more firmly</b> than the original or may <b>mix</b> information from the document with what the model “knew” before. In very long documents, details in the middle are easier to miss.',
      visual:{type:'compare',
        left:{icon:'✅', title:'What it does well', lines:['Structures the ideas','Highlights the deadlines','Explains in plain terms','Saves hours']},
        right:{icon:'⚠️', title:'Where it goes wrong', lines:['Leaves out exceptions','Oversimplifies','Mixes up sources','Loses details in the middle']}}},
    {t:'mcq', q:'Which summary request is most useful?', options:['“Summarise.”','“Summarise this regulation in 5 points for new staff, and list their deadlines and obligations separately, with the page for each.”','“Tell me if the document is good.”','“Read it and remember it.”'], answer:1,
      feedback:['Too general. You get a summary that may not contain what you need.','Exactly. Audience, length, what to highlight and references for checking.','That isn\'t a summary request, and “good” has no criterion.','You get nothing useful, and the model doesn\'t keep the document for other conversations.'],
      explain:'A good request answers four questions: who the summary is for, how long it should be, what must stand out and how you\'ll check it. Page references turn checking from a full re-read of the document into a few minutes\' work.'},
    {t:'sort', q:'Can you upload the document to a public chatbot?', buckets:['👍 Yes, it\'s public or has no sensitive data','⛔ No, it contains sensitive data'], items:[
      {text:'A regulation published on the website', b:0},{text:'A client\'s contract, with their details', b:1},{text:'A law published in the Official Journal', b:0},
      {text:'An employee\'s medical file', b:1},{text:'The organisation\'s published annual report', b:0},{text:'Colleagues\' performance reviews', b:1}
    ], explain:'Documents that are already public don\'t expose anyone. Those with personal or health data, or about evaluating people, don\'t go into a public chatbot, even if you only want a summary. There are two solutions for them: anonymise the text, or use the tool your organisation has approved (module 6).'},
    {t:'tf', q:'An AI summary always contains everything important in the document.', answer:false,
      explain:'A summary is, by definition, a selection, and the model may misjudge what\'s important to you. The things most often left out are exceptions, conditions and details from the middle of long documents. For decisions, always check the points you rely on in the document itself.'},
    {t:'recap', points:['Ask for targeted summaries: for whom, how long, what to highlight.','Ask for page references so you can check quickly.','Documents with sensitive data don\'t go into public chatbots.']}
  ]},
  { id: 'm4l3', title: 'Tables, figures and Excel', steps: [
    {t:'info', title:'A patient helper for spreadsheets', guide:'Switch between the two requests.',
      body:'AI helps you write formulas, understand a formula someone else sent you, turn messy text into a table or spot trends in data. Tell it where the data is and what result you want.',
      visual:{type:'toggle', options:[
        {label:'A new formula', input:'In Excel, column B has the hiring date. In column C I want the length of service in whole years, as of today.', output:'You can use the DATEDIF function, which calculates the difference between two dates in whole years: =DATEDIF(B2,TODAY(),"y"). Type the formula in C2 and drag it down. If your Excel uses a semicolon as the separator, replace “,” with “;”. If your Excel is in another language, the function names may differ, and the AI can translate them for you.'},
        {label:'Explain a formula', input:'What does the formula =IF(C2>=5,"Yes","No") do?', output:'It checks whether the value in C2 is at least 5. If so, it shows “Yes”; otherwise it shows “No”. For example, if C2 is length of service, the formula tells you who has at least 5 years.'}
      ]}},
    {t:'info', title:'Always check the figures', guide:'This difference matters.',
      body:'A language model “writes” numbers like any other text, so it can get calculations wrong, especially long ones. Some apps run a small program in the background for calculations, which makes them much more accurate, but you still check a few rows.<br><br><b>The rule:</b> AI suggests the method, Excel does the calculation, you check the result.',
      visual:{type:'compare',
        left:{icon:'✍️', title:'A calculation “written” as text', lines:['Looks right','Can go wrong with big numbers','Doesn\'t show you the steps','You must check it']},
        right:{icon:'🧮', title:'A calculation done in Excel', lines:['The formula is visible','It can be rechecked','It updates itself','AI just wrote the formula for you']}}},
    {t:'info', title:'What else you can ask for', guide:'Tap each idea.',
      body:'A few uses that save a lot of time:',
      visual:{type:'reveal', layout:'grid', items:[
        {icon:'🧹', label:'Clean-up', text:'“Turn this list, copied from an e-mail, into a table with the columns Name, Job title, Phone.”'},
        {icon:'🔎', label:'Trends', text:'“What do you notice in these monthly sales? What are the 3 biggest changes and what might explain them?”'},
        {icon:'🩹', label:'Errors', text:'“My formula gives #VALUE!. Here is the formula and a sample of the data. Why?”'},
        {icon:'📈', label:'Charts', text:'“What type of chart suits showing how the budget has changed over 5 years?”'}
      ]}},
    {t:'mcq', q:'Which request will produce the most useful formula?', options:['“Give me a formula.”','“In Excel, column B has the hiring date. In column C I want the length of service in whole years, as of today.”','“Excel isn\'t working.”','“Do my calculations.”'], answer:1,
      feedback:['The AI doesn\'t know what you want to calculate.','Exactly. You say where the data is and what result you want.','It describes neither the problem nor the data.','It doesn\'t say what to calculate or on which data.'],
      explain:'For a good formula, AI needs three pieces of information: where the data is (column, row), what it looks like (dates, numbers, text) and what result you want. With a sample of two or three rows, the result is almost always right first time.'},
    {t:'mcq', q:'A chatbot tells you the total of a list of 40 invoices is €128,450. What do you do?', options:['Put it straight into the report','Put the list in Excel, calculate with SUM and compare','Ask it whether it\'s sure','Round it to €128,000'], answer:1,
      feedback:['Risky. Totals calculated as text can be wrong.','Exactly. Excel does the calculation, you compare.','It will probably say it\'s sure, even if it\'s wrong.','Rounding doesn\'t fix a possible mistake.'],
      explain:'With long lists of numbers, a language model may skip a row or get an addition wrong, and the result looks just as convincing. A calculation in Excel takes a few seconds and gives you certainty. If the app says it ran code for the calculation, the risk is lower, but a quick check is still worth it.'},
    {t:'match', q:'Match each situation with the right request', pairs:[['Messily written data','“Turn the list into a table with the columns…”'],['A formula from a colleague','“Explain step by step what this formula does…”'],['A large sales table','“What trends do you see in this data?”'],['A formula that gives an error','“The formula gives #VALUE!. Why, and how do I fix it?”']],
      explain:'In all four cases, success depends on how concretely you describe the situation. Paste a sample of the data (with no personal information), say what you want to achieve and, for errors, copy the exact error message.'},
    {t:'recap', points:['AI writes and explains formulas, cleans up data and finds trends.','Important calculations are done by Excel, not by the chatbot\'s text.','Describe where the data is, what it looks like and what result you want.']}
  ]},
  { id: 'm4l4', title: 'Ideas, plans and meetings', steps: [
    {t:'info', title:'An ideas partner', guide:'Switch between the two uses.',
      body:'AI is a good brainstorming partner: it quickly gives you lots of ideas, which you then choose from and develop. It\'s also useful as a “sparring partner” before a difficult discussion.',
      visual:{type:'toggle', options:[
        {label:'Brainstorming', input:'Give me 5 ideas for increasing turnout at public consultations in our town.', output:'1. Short, 30-minute consultations after working hours. 2. A simple online form with 3 questions. 3. Notices at the school and the local clinic. 4. A one-page summary of the project under discussion. 5. A public response to the proposals received, so people can see they\'ve been heard.'},
        {label:'Meeting prep', input:'Play the most critical member of the council. What tough questions would you ask me about the budget for the park?', output:'1. Why now, and not after the road repairs? 2. What annual maintenance costs have you estimated? 3. Who was consulted? 4. What happens if the tender comes in more expensive? 5. How will we measure whether the park is used?'}
      ]}},
    {t:'info', title:'Transcripts and meeting notes', guide:'Useful, but with a few rules.',
      body:'Many video-conferencing apps can transcribe meetings and generate summaries or task lists. Before you use such a feature: <b>inform the participants</b>, follow your organisation\'s rules and avoid meetings where sensitive data is discussed. Check the generated task list: owners and deadlines may be assigned wrongly.',
      visual:{type:'compare',
        left:{icon:'✅', title:'Good to know', lines:['Saves note-taking time','Helps those who were absent','Creates the task list quickly']},
        right:{icon:'⚠️', title:'Watch out for', lines:['Participants\' consent','Confidential discussions','Wrongly assigned owners']}}},
    {t:'info', title:'A patient teacher', guide:'Perhaps the most underrated use.',
      body:'AI can explain any new subject to you, at your level, without judging you: “explain to me like a beginner what a small-value public procurement is”, then “give me an example”, then “test me with 3 questions”. Anything important (a rule, a procedure) you then confirm from the official source or with a specialist colleague.'},
    {t:'sort', q:'Good to delegate to AI, or do you keep it?', buckets:['🤖 Good to delegate to AI','🧑 You keep it'], items:[
      {text:'Headline ideas for a newsletter', b:0},{text:'A first outline of a project plan', b:0},{text:'The final decision on the budget', b:1},
      {text:'Practice questions for an interview', b:0},{text:'Final feedback for an employee', b:1},{text:'A message of condolence to a colleague', b:1}
    ], explain:'AI is excellent at preparatory work: ideas, outlines, questions. Decisions, evaluating people and deeply personal messages stay with you: the former because you bear the consequences, the latter because their value lies precisely in the fact that they come from you.'},
    {t:'mcq', q:'Which use of AI at work is the riskiest?', options:['Headline ideas for a newsletter','Proofreading a public announcement','Pasting clients\' contracts, with names and ID numbers, into a free chatbot','Explaining a technical term'], answer:2,
      feedback:['Very low risk. At worst, the ideas aren\'t good.','Low risk. The announcement is public anyway, and you check the proofreading.','Exactly. Clients\' personal data goes to an external provider, with no legal basis and no safeguards.','Low risk, especially if you check the explanation.'],
      explain:'The risk doesn\'t come from the task itself, but from the data involved. A free chatbot for personal use isn\'t the right place for client data: it may be stored, it may be used for training depending on the settings, and the organisation may breach the GDPR. Module 6 shows you how to anonymise texts.'},
    {t:'tf', q:'Participants must be informed before a meeting is recorded and transcribed with AI.', answer:true,
      explain:'Recording and transcribing means processing people\'s voices and opinions, which is personal data. Informing participants is a matter of respect and, in most cases, a legal obligation. Many apps show a notice automatically, but it\'s good practice to say so yourself at the start of the meeting.'},
    {t:'recap', points:['AI is good for ideas, outlines, meeting preparation and learning.','Transcripts require informing participants and checking the tasks.','Decisions and personal messages stay with you.']}
  ]}
  ]
},
{
  id: 'm5', title: 'When AI gets it wrong', zone: 'The Swamp of Illusions', subtitle: 'Hallucinations, fact-checking, bias', color: '#E0457B', icon: 'alert',
  lessons: [
  { id: 'm5l1', title: 'Hallucinations', steps: [
    {t:'info', title:'Inventions stated with confidence', guide:'Tap each type of hallucination.',
      body:'A <b>hallucination</b> is information invented by AI and presented confidently, as if it were true. It isn\'t a deliberate lie: the model doesn\'t know it has made something up. It happens most often with precise details.',
      visual:{type:'reveal', layout:'grid', items:[
        {icon:'⚖️', label:'Invented laws', text:'A law number, an article or a court ruling that doesn\'t exist, or exists but says something else.'},
        {icon:'💬', label:'False quotes', text:'Sentences attributed to real people who never said them.'},
        {icon:'📚', label:'Non-existent sources', text:'Books, studies or articles with plausible titles and authors, all invented.'},
        {icon:'🔢', label:'Figures', text:'Percentages and statistics “from a recent study”, with no real source.'},
        {icon:'🧑', label:'Names and roles', text:'Who runs an institution, who wrote a report, who won an award.'},
        {icon:'🔗', label:'Links', text:'Web addresses that look correct but lead to a page that doesn\'t exist or to different content.'}
      ]}},
    {t:'info', title:'Why it makes things up', guide:'The link with what you learned in module 2.',
      body:'The model produces <b>plausible</b> text, not <b>verified</b> text. When it doesn\'t have the information, it doesn\'t naturally stop. It carries on with whatever “sounds” right: a law number looks like “Law No. X/year”, so it produces a number and a year.<br><br>Newer models make mistakes less often than older ones, and some admit they don\'t know more often, but the problem hasn\'t gone away.',
      visual:{type:'compare',
        left:{icon:'✍️', title:'What the model does', lines:['Produces text that sounds right','Follows the form of a law, a quote','Writes just as confidently when it doesn\'t know']},
        right:{icon:'🚫', title:'What it doesn\'t do', lines:['Doesn\'t check against reality','Doesn\'t know when it\'s inventing','Doesn\'t always warn you']}}},
    {t:'info', title:'A real case', guide:'It happens to professionals too.',
      body:'In 2023, in the United States, two lawyers filed a court document citing rulings that ChatGPT had invented. The rulings had party names, case numbers and quotations, all plausible and all false. The judge fined the lawyers.<br><br>The lesson isn\'t “don\'t use AI”, but “<b>don\'t use what you haven\'t checked</b>”.'},
    {t:'spot', q:'Hallucination detective: tap the statements that need checking', segments:['', {p:'Under Law No. 482/2019', hit:true}, ', public institutions must appoint an AI officer. ', {p:'A 2023 Harvard study shows that 87% of employees', hit:true}, ' use AI every day. ', {p:'AI can help with drafting documents', hit:false}, ', but ', {p:'the text must be checked by a person', hit:false}, '.'],
      explain:'The law number and the study with a percentage are exactly the kind of precise details where hallucinations appear: they look credible but may be invented. In this example, the law is invented. The other two statements are general and true, so they don\'t need special checking.'},
    {t:'mcq', q:'The AI tells you: “Under Law No. 482/2019, institutions must appoint an AI officer.” What do you do?', options:['Copy it into the report','Look up the law on the official legislation portal before using it','Use it, because it has a number and a year, so it seems precise','Send it to colleagues as news'], answer:1,
      feedback:['Risky. If the law is invented, the mistake becomes yours.','Exactly. A few minutes of checking saves you from a public mistake.','A number and a year give an appearance of precision, not a guarantee.','You\'d be spreading unverified information.'],
      explain:'Precise details (number, year, article) look like evidence, but to a model they\'re just plausible forms of text. On your country\'s official legislation portal you can check in a few minutes whether the law exists and what it says. The law in the example is invented.'},
    {t:'tf', q:'If the AI answers very confidently, the information is definitely correct.', answer:false,
      explain:'The tone is part of the style the model learned: good texts “sound” confident, so its answers sound confident too. There\'s no link between how sure an answer seems and how correct it is. Some apps say “I\'m not sure” more often, but you can\'t rely on that.'},
    {t:'recap', points:['A hallucination is invented information, stated with confidence.','It appears most often with laws, quotes, sources, figures, names and links.','The model produces plausible text, not verified text, so checking is your job.']}
  ]},
  { id: 'm5l2', title: 'How to check', steps: [
    {t:'info', title:'Checking in four steps', guide:'Go through the steps.',
      body:'Checking doesn\'t have to be complicated. A simple routine, repeated, becomes a habit.',
      visual:{type:'steps', items:[
        {icon:'🔎', label:'Identify', text:'Mark the precise statements: figures, dates, laws, names, quotes.'},
        {icon:'📎', label:'Ask for the source', text:'Ask the AI where each statement comes from. If it can\'t give a concrete source, that\'s a warning sign.'},
        {icon:'🌐', label:'Open the source', text:'Open the page yourself and check that it says exactly the same thing, not just something similar.'},
        {icon:'🧑‍⚖️', label:'Confirm', text:'For important decisions, confirm with a specialist: a lawyer, an accountant, a doctor.'}
      ]}},
    {t:'info', title:'Where to check', guide:'Tap each source.',
      body:'For official information, go straight to the source, not to a summary on some random website.',
      visual:{type:'reveal', layout:'grid', items:[
        {icon:'⚖️', label:'Legislation portal', text:'Your country\'s official legislation portal: laws and regulations in their current, consolidated form.'},
        {icon:'🇪🇺', label:'eur-lex.europa.eu', text:'European Union law, including regulations that apply directly in every member state.'},
        {icon:'🧾', label:'Tax authority', text:'Taxes, returns and tax deadlines, on the tax authority\'s official website.'},
        {icon:'📊', label:'Statistics office', text:'Your national statistics office or Eurostat: official data on population, the economy and prices.'},
        {icon:'🏛️', label:'Institution websites', text:'Ministries, agencies, local councils: procedures, forms, programmes.'},
        {icon:'📰', label:'Reliable press', text:'For recent events, several serious news sources, not just one.'}
      ]}},
    {t:'info', title:'The rule of proportion', guide:'Move the slider.',
      body:'You don\'t check everything the same way. The bigger the consequences of a mistake, the more carefully you check.',
      visual:{type:'slider', label:'How serious would a mistake be?', barLabel:'Checking needed', stops:[
        {label:'Minor', bar:10, caption:'Headline ideas, wording suggestions. Pick what you like, no special checking.'},
        {label:'Moderate', bar:45, caption:'A summary of an internal document. Check the key points in the document.'},
        {label:'Serious', bar:80, caption:'A legal deadline, an amount in a contract. Check the official source.'},
        {label:'Very serious', bar:100, caption:'Health, people\'s rights, large sums of money. Check the official source and confirm with a specialist.'}
      ]}},
    {t:'order', q:'Put the steps for checking an important piece of information in order', items:['Identify the precise statements (figures, laws, names)','Ask the AI for the source of each one','Open the source and check it says the same thing','For important decisions, confirm with a specialist'],
      explain:'The order matters: first you know what you\'re checking, then you find the source, then you read it yourself. Step three is the one most often skipped, because a link “looks” like proof. But only when you open the page do you see whether it says exactly what the AI claimed.'},
    {t:'mcq', q:'The AI gives you a link as a source. You open the page and it\'s about something else. What do you conclude?', options:['The source is fine, the page has just changed','The statement isn\'t supported by the source, so I treat it as unverified','I search the same page until I find something similar','The link doesn\'t matter anyway'], answer:1,
      feedback:['Possibly, but you can\'t know that. Until you find confirmation, the statement remains unverified.','Exactly. A source that doesn\'t confirm the statement isn\'t a source.','Risky. You end up forcing an interpretation onto a text that doesn\'t say that.','It does matter: it\'s the only way to check.'],
      explain:'Models can generate plausible links or wrongly associate a statement with a real page. The rule is simple: a statement is verified only when you\'ve read it yourself, in the source, worded the same way. Otherwise, look for it in an official source or drop it.'},
    {t:'match', q:'How much do you check? Match each situation', pairs:[['Headline ideas for a poster','No checking needed'],['The deadline for filing a tax return','Check the official website'],['A summary of an internal document','Check the essentials in the document'],['Interpreting a clause in a contract','Confirm with a lawyer']],
      explain:'The rule of proportion makes checking sustainable: you don\'t waste time on small things, but you don\'t take risks with important ones. The more a mistake would cost (money, rights, reputation), the more official the source needs to be.'},
    {t:'recap', points:['The routine: identify, ask for the source, open the source, confirm.','For official information, go straight to official sources.','The bigger the consequences, the more carefully you check.']}
  ]},
  { id: 'm5l3', title: 'Bias', steps: [
    {t:'info', title:'AI picks up stereotypes', guide:'Compare what the model saw with what it then assumes.',
      body:'AI learns from texts and data produced by people, stereotypes and all. If engineers in the training data are more often men, the model may assume an engineer is a man. This is called <b>bias</b>.',
      visual:{type:'compare',
        left:{icon:'📚', title:'What it saw in the data', lines:['More male engineers','More female nurses','Certain names linked with certain jobs']},
        right:{icon:'🤖', title:'What it then assumes', lines:['“The engineer… he”','“The nurse… she”','Different ratings for identical CVs']}}},
    {t:'info', title:'A well-known case', guide:'Why it matters in recruitment.',
      body:'In 2018, the Reuters news agency reported that a large technology company had abandoned an AI tool for screening CVs. It had been trained on the CVs received in previous years, mostly from men, and had come to penalise CVs that mentioned activities “for women”.<br><br>Nobody had programmed it to discriminate. It learned the pattern from the data.'},
    {t:'info', title:'What you can do', guide:'Three simple habits.',
      body:'<b>Notice</b> imbalances: are all the examples about the same kind of person? <b>Ask explicitly</b> for diversity: “give me examples that vary by gender, age and region”. <b>Don\'t let AI decide on its own</b> about people: for hiring, evaluations or benefits, a person analyses and decides. That\'s why the AI Act treats these uses as <b>high-risk</b> (module 7).'},
    {t:'sort', q:'Where is special attention to bias needed?', buckets:['⚠️ Special attention','🙂 Low risk'], items:[
      {text:'Screening CVs', b:0},{text:'Evaluating employee performance', b:0},{text:'Headline ideas for an article', b:1},
      {text:'Proofreading a text', b:1},{text:'Approving a loan', b:0},{text:'Translating a menu', b:1}
    ], explain:'Special attention is needed wherever the result directly affects a person: a job, an evaluation, a loan. There, a bias in the data becomes a real injustice. For tasks with no impact on particular people, the risk is low.'},
    {t:'mcq', q:'You ask for 5 examples of “successful managers” and get only men over 50. What do you do?', options:['Accept it, that\'s what the data looks like','Notice the imbalance and explicitly ask for diverse examples','Stop using AI','Ignore it, it\'s an unimportant technical issue'], answer:1,
      feedback:['The data reflects the past, not the full reality, nor what you want to convey.','Exactly. Noticing is the first step, asking explicitly is the second.','There\'s no need. The problem is easy to fix once you notice it.','If the material goes public, it passes on a stereotype.'],
      explain:'The model reproduced what it most often came across in the data. If you use these examples in a presentation or a course, you pass the stereotype on. An explicit request (“examples that vary by gender, age, field and country”) corrects the result in seconds.'},
    {t:'tf', q:'Because it\'s a machine, AI is automatically neutral and objective.', answer:false,
      explain:'AI is only as neutral as the data it learned from, and that data reflects people\'s history and habits, imbalances included. What\'s more, it seems objective precisely because it\'s a machine, so its biases are harder to notice than a person\'s.'},
    {t:'recap', points:['AI picks up the stereotypes in its training data.','The risk is high when the result directly affects people: hiring, evaluations, loans.','Notice, ask explicitly for diversity, and don\'t let AI decide on its own about people.']}
  ]},
  { id: 'm5l4', title: 'People remain responsible', steps: [
    {t:'info', title:'An assistant, not a decision-maker', guide:'Go through the cycle of responsible use.',
      body:'When you sign a document, send an e-mail or make a decision, <b>the responsibility is yours</b>, not the tool\'s. “ChatGPT said so” isn\'t an excuse your manager, a client or a court will accept.',
      visual:{type:'steps', items:[
        {icon:'🤖', label:'AI suggests', text:'Drafts, ideas, summaries, versions.'},
        {icon:'🔍', label:'A person checks', text:'The facts, the figures, the tone, whether it fits the real situation.'},
        {icon:'🧑‍⚖️', label:'A person decides', text:'What to keep, what to change, what to send.'},
        {icon:'✍️', label:'A person takes responsibility', text:'Signs, sends and answers for the result.'}
      ]}},
    {t:'info', title:'The automation trap', guide:'It happens to everyone, especially when we\'re in a hurry.',
      body:'When a tool is right many times in a row, we start to stop checking it. This is called <b>automation bias</b>, and it gets stronger the more tired or rushed we are.<br><br>The antidote: short but <b>mandatory</b> checks on important things, even when “it has always worked fine”.'},
    {t:'info', title:'Transparency', guide:'Tap each situation.',
      body:'In many situations it\'s right to say you used AI. Check your organisation\'s rules too: some require it explicitly.',
      visual:{type:'reveal', layout:'grid', items:[
        {icon:'🎓', label:'In education', text:'Papers, homework, research: the school\'s or university\'s rules say what is allowed and how to declare AI use.'},
        {icon:'📢', label:'Public communication', text:'Texts published in an institution\'s name: someone has to take responsibility for the content.'},
        {icon:'🖼️', label:'Images and video', text:'Content generated or altered with AI that looks real must be labelled. The AI Act requires this.'},
        {icon:'🏢', label:'At work', text:'Some organisations ask you to mention when a document was prepared with AI.'}
      ]}},
    {t:'mcq', q:'A colleague sent an official reply containing wrong information generated by AI. Who is responsible?', options:['The company that created the AI','The colleague and the institution that sent the reply','Nobody, a machine made the mistake','The citizen, for not checking'], answer:1,
      feedback:['The provider isn\'t responsible for how you use the texts it generates.','Exactly. Whoever uses the tool answers for what they send.','The reply went out in the name of people and an institution.','Citizens are entitled to rely on an official reply.'],
      explain:'The tool bears no legal or professional responsibility. The official reply carries the signature of an institution and a person, and the consequences (corrections, complaints, sanctions) are theirs. That\'s exactly why checking before sending isn\'t optional.'},
    {t:'mcq', q:'The AI has correctly checked contracts for you 20 times. On the 21st it says “everything is fine”. What do you do?', options:['Sign it, it\'s been right every time','Do my usual check of the key clauses','Stop using AI for contracts','Ask it to check twice'], answer:1,
      feedback:['That\'s exactly the automation trap.','Exactly. A short but mandatory check protects you.','There\'s no need to give it up. You need to stay in control.','A second check by the same tool can repeat the same mistake.'],
      explain:'A tool being right many times doesn\'t guarantee it\'s right now, especially if a contract has an unusual clause. Keep a short checklist (parties, amounts, deadlines, penalties, termination) that you go through every time, whatever the AI says.'},
    {t:'flip', q:'Myth or fact? Flip each card', cards:[
      {front:'“If the AI got it wrong, it\'s the AI\'s fault.”', tag:'Myth', back:'Responsibility stays with the person and the organisation using the text.'},
      {front:'“The more I trust it, the less I check.”', tag:'Fact', back:'That\'s the automation trap. That\'s why important checks remain mandatory.'},
      {front:'“Generated content that looks real must be labelled.”', tag:'Fact', back:'The AI Act requires deepfakes and certain generated texts to be labelled.'},
      {front:'“If I use AI, I no longer need to understand the subject.”', tag:'Myth', back:'Without understanding the subject, you can\'t spot the mistakes.'}
    ]},
    {t:'recap', points:['AI suggests; a person checks, decides and takes responsibility.','Automation bias is a trap: important checks remain mandatory.','Being open about using AI is often right and sometimes required.']}
  ]}
  ]
},
{
  id: 'm6', title: 'Your data and safety', zone: 'The Data Fortress', subtitle: 'What to type, what not to type, how to protect yourself', color: '#7C4DDB', icon: 'shield',
  lessons: [
  { id: 'm6l1', title: 'What not to type into a chatbot', steps: [
    {t:'info', title:'Where your data goes', guide:'Follow the journey of a message.',
      body:'What you type into a chatbot doesn\'t stay on your computer. It goes to the provider\'s servers and, depending on the settings and the type of account, may be kept for a while, reviewed for safety checks or used to train future models.',
      visual:{type:'steps', items:[
        {icon:'⌨️', label:'You type', text:'Your message and any uploaded documents leave your device.'},
        {icon:'🏢', label:'The provider\'s servers', text:'They are processed on the servers of the company providing the service, often in another country.'},
        {icon:'🗄️', label:'Storage', text:'Conversations may be kept for a while, even after you delete them from the list, according to the provider\'s policy.'},
        {icon:'🧪', label:'Possible use', text:'Depending on the settings, they may be read for safety checks or used for training.'}
      ]}},
    {t:'info', title:'The no-go list', guide:'Tap each category.',
      body:'<b>The simple rule:</b> don\'t type anything into a chatbot that you wouldn\'t send by e-mail to an outside company. In particular, never put the following into unapproved tools:',
      visual:{type:'reveal', layout:'grid', items:[
        {icon:'🪪', label:'Identification data', text:'National ID or passport numbers, home address, phone, personal e-mail, yours or anyone else\'s.'},
        {icon:'🩺', label:'Health data', text:'Diagnoses, treatments, sick leave. Under the GDPR, these are specially protected data.'},
        {icon:'💳', label:'Financial data', text:'Card numbers, bank accounts, individual salaries, debts.'},
        {icon:'🔑', label:'Passwords and codes', text:'Passwords, access codes, API keys. Never, in any form.'},
        {icon:'📁', label:'Confidential documents', text:'Unsigned contracts, bids, strategies, classified or “internal use only” documents.'},
        {icon:'🧒', label:'Data about children', text:'Any information that identifies a child: name, school, family situation.'}
      ]}},
    {t:'info', title:'Why it matters legally, too', guide:'It isn\'t just a matter of caution.',
      body:'When you enter other people\'s personal data (citizens, clients, colleagues) into an external tool, your organisation <b>processes</b> that data and <b>transfers</b> it to a third party. Without a legal basis and a proper contract with the provider, this may breach the GDPR and internal rules, even if your intentions were good.'},
    {t:'mcq', q:'Which information can you safely put into a public chatbot?', options:['A citizen\'s ID number and address','Your e-mail account password','A public text from the institution\'s website, for summarising','A colleague\'s medical diagnosis'], answer:2,
      feedback:['A person\'s identification data: no.','Never, in any tool.','Exactly. Information that\'s already public doesn\'t expose anyone.','Health data, specially protected: no.'],
      explain:'The simple test: is the information already public, or does it identify nobody? Then you can use it. If it identifies a person, is secret or belongs to the organisation, either anonymise it, use the tool your organisation has approved, or don\'t use it at all.'},
    {t:'tf', q:'If you delete the conversation, the data definitely disappears completely from the provider\'s servers.', answer:false,
      explain:'Deleting it from your list doesn\'t always mean immediate deletion from the servers. Many providers keep data for a while, for example for safety checks or legal obligations. The policy differs from one provider to another, so the safe rule remains: don\'t enter in the first place what shouldn\'t end up there.'},
    {t:'sort', q:'Can you type this into a public chatbot?', buckets:['👍 Yes','⛔ No'], items:[
      {text:'“Explain what a small-value public procurement is.”', b:0},{text:'“Summarise John Smith\'s contract, ID number…”', b:1},{text:'“Proofread this public announcement.”', b:0},
      {text:'“My password is… why isn\'t it working?”', b:1},{text:'“My colleague has depression, how should I write to her?”, with her name', b:1},{text:'“Give me ideas for activities for a meeting.”', b:0}
    ], explain:'General questions, public texts and requests for ideas don\'t expose anyone. Identification data, passwords and health information about a named person don\'t belong there. In the last, delicate situation, you can ask for advice without naming the person and without details that identify her.'},
    {t:'recap', points:['What you type goes to the provider\'s servers and may be kept.','The no-go list: identification, health, finances, passwords, confidential documents, children.','Other people\'s data entered into external tools may breach the GDPR.']}
  ]},
  { id: 'm6l2', title: 'Anonymisation', steps: [
    {t:'info', title:'Keep the problem, remove the person', guide:'Compare the original text with the anonymised one.',
      body:'You can use AI for real cases too, as long as you remove everything that identifies the person. Replace names with a role (“Citizen A”), remove the ID number, the address and the case number, and change the details that would give away who it is. AI needs the problem, not the person\'s identity.',
      visual:{type:'compare',
        left:{icon:'📄', title:'Original', lines:['Maria Ionescu, aged 67','8 Linden Street, Greenfield','ID no. 2570314…','Case file no. 1245/2026','Asks to defer paying a tax']},
        right:{icon:'🕶️', title:'Anonymised', lines:['A pensioner','From the region','(removed)','(removed)','Asks to defer paying a tax']}}},
    {t:'info', title:'Direct and indirect identifiers', guide:'Tap each type.',
      body:'Some information identifies a person directly. Other information identifies them only when combined. You check both.',
      visual:{type:'reveal', layout:'grid', items:[
        {icon:'🪪', label:'Direct', text:'Name, ID number, phone, e-mail, address, case number, car registration number.'},
        {icon:'🧩', label:'Indirect', text:'An unusual job title, exact age, a small town, the precise date of an event.'},
        {icon:'➕', label:'Combinations', text:'“The only vet in village X, aged 45” identifies a person without any name.'},
        {icon:'🖼️', label:'Images', text:'Photos, screenshots and scanned documents may contain names, signatures or faces.'}
      ]}},
    {t:'info', title:'The technique, in brief', guide:'Four moves that become a habit.',
      body:'<b>Replace</b> names with roles (“the client”, “employee A”). <b>Remove</b> direct identifiers. <b>Generalise</b> details: “aged 67” becomes “a pensioner”, “Greenfield” becomes “a town”. <b>Keep</b> only what\'s needed for the task. If the task can\'t be done without the real data, use the tool your organisation has approved.'},
    {t:'spot', q:'The anonymiser: tap all the data that identifies the person', segments:['', {p:'Mrs Maria Popescu', hit:true}, ', ', {p:'ID no. 2750314…', hit:true}, ', ', {p:'of 8 Linden Street, Greenfield', hit:true}, ', ', {p:'asked to defer the payment', hit:false}, ' because ', {p:'she is in the County Hospital', hit:true}, '. ', {p:'The request was received on Monday', hit:false}, '.'],
      explain:'The name, ID number and address are direct identifiers. Being in hospital is health information, specially protected, and it also helps identify her. What remains (the deferral request and the day it was received) is enough for the AI to help you draft a reply.'},
    {t:'mcq', q:'Which version is correctly anonymised?', options:['“John Smith, ID no. 1850101…, of 3 Flower Street, filed a complaint.”','“A local resident filed a complaint about noise.”','“John S., 3 Flower Street, filed a complaint.”','“Mr Smith at number 3 filed a complaint.”'], answer:1,
      feedback:['It contains all the direct identifiers.','Exactly. It keeps the problem, with no way of finding out who it is.','An initial plus the exact address identifies the person.','A surname plus a house number is enough to identify someone.'],
      explain:'Anonymisation means that nobody reading the text can find out who it\'s about, not even by combining the details. Initials and partial addresses aren\'t enough. The correct version keeps only what\'s needed for the task: the type of complaint.'},
    {t:'tf', q:'Only the name matters. The other details can\'t identify a person.', answer:false,
      explain:'Age, job, town and the date of an event, taken together, can identify a person as surely as a name, especially in small communities. The GDPR treats as personal data any information that allows identification, directly or indirectly.'},
    {t:'recap', points:['Keep the problem, remove the person.','Check both direct identifiers and combinations of details.','The technique: replace, remove, generalise, keep only what\'s needed.']}
  ]},
  { id: 'm6l3', title: 'Accounts, settings and rules', steps: [
    {t:'info', title:'Personal account or organisation account', guide:'Compare the two types.',
      body:'The same tool can have very different rules depending on the type of account. Versions for organisations usually come with extra contractual safeguards for data.',
      visual:{type:'compare',
        left:{icon:'🙋', title:'Personal account (free)', lines:['Conversations may be used for training, depending on settings','You accept the terms','No contract with your organisation','Suitable for personal use']},
        right:{icon:'🏢', title:'Organisation account', lines:['As a rule, data isn\'t used for training','A contract and data safeguards','Managed by IT','Suitable for everyday work']}}},
    {t:'info', title:'The settings that matter', guide:'Tap each setting. You\'ll usually find them under Settings, in the Data or Privacy section.',
      body:'It\'s worth spending five minutes in the settings of the app you use.',
      visual:{type:'reveal', layout:'grid', items:[
        {icon:'🧪', label:'Use for training', text:'Many apps let you stop your conversations being used to improve the models.'},
        {icon:'🕓', label:'History', text:'You can choose whether to keep conversations or use a temporary mode.'},
        {icon:'🧠', label:'Memory', text:'The feature that remembers information about you between conversations. Check what it has remembered and delete what you don\'t want.'},
        {icon:'🔗', label:'Shared links', text:'A conversation shared by link can be read by anyone who has the link. Don\'t share conversations containing internal data.'},
        {icon:'🔌', label:'Connectors', text:'Access to your e-mail, calendar or documents. Grant only what you need, and only on the right account.'},
        {icon:'🧩', label:'Browser extensions', text:'AI extensions can read the pages you open. Install only what has been approved.'}
      ]}},
    {t:'info', title:'“Shadow AI”', guide:'One of the biggest risks, and one of the easiest to avoid.',
      body:'Secretly using unapproved AI apps at work is called <b>“shadow AI”</b>. People do it with good intentions, to work faster, but the organisation\'s data ends up in places nobody controls.<br><br>If your organisation has rules on AI, follow them. If it doesn\'t, ask. Often a simple question triggers useful rules for the whole team.'},
    {t:'sort', q:'Safe practice or risky?', buckets:['✅ Safe','⚠️ Risky'], items:[
      {text:'Turning off the use of your conversations for training', b:0},{text:'Sending a public link to a conversation with internal data', b:1},
      {text:'Using the account provided by your organisation', b:0},{text:'Installing an unknown AI extension on your work computer', b:1},
      {text:'Reading the internal policy on AI', b:0},{text:'Using a personal account for work, without telling anyone', b:1}
    ], explain:'Safe practices have something in common: you know where the data goes and who controls it. Risky ones move the organisation\'s data into uncontrolled places: a link anyone can open, an extension that reads everything you see, a personal account with no contract.'},
    {t:'mcq', q:'Your organisation has no rules on AI. What do you do?', options:['Use any app, whatever','Ask management or the IT/data protection officer and, in the meantime, don\'t enter sensitive data','Never use anything again','Install every AI app on your work computer'], answer:1,
      feedback:['Risky: the organisation\'s data may end up in uncontrolled places.','Exactly. Ask for rules and, until then, apply basic caution.','There\'s no need. You can use AI for tasks with no sensitive data.','The exact opposite of caution.'],
      explain:'Having no rules doesn\'t mean anything goes; it means the risk is unmanaged. Your question helps the organisation, because the AI Act requires organisations that use AI to support their staff\'s AI literacy, and internal rules are the first step. Until then, use AI only for public or anonymised information.'},
    {t:'tf', q:'AI browser extensions may have access to the content of the pages you open.', answer:true,
      explain:'Many extensions ask for permission to “read and change all your data on all websites”. That can include your e-mail, internal apps or documents open in the browser. Check the permissions before installing and, on a work computer, install only what the IT department approves.'},
    {t:'recap', points:['An organisation account usually comes with better safeguards than a personal one.','Check the settings: training, history, memory, links, connectors, extensions.','Avoid “shadow AI”: use approved tools or ask for rules.']}
  ]},
  { id: 'm6l4', title: 'Deepfakes and fraud', steps: [
    {t:'info', title:'Fake voices, faces and messages', guide:'Tap each type of fraud.',
      body:'AI can imitate voices, faces and writing styles. Scammers use it for ever more convincing fraud, and the clumsy wording that used to give a scam away has disappeared.',
      visual:{type:'reveal', layout:'grid', items:[
        {icon:'📞', label:'Cloned voice', text:'A call in the voice of a relative or your boss, urgently asking for money. A few seconds of recording can be enough to clone a voice.'},
        {icon:'🎬', label:'Celebrity videos', text:'Fake clips in which public figures “recommend” investments or products.'},
        {icon:'📧', label:'Perfect phishing', text:'Personalised e-mails with no mistakes, imitating your bank, a courier or an institution.'},
        {icon:'👔', label:'“A message from the boss”', text:'Urgent requests for payments or data, apparently from management.'},
        {icon:'🖼️', label:'Fake images', text:'“Proof” photos of events that never happened.'}
      ]}},
    {t:'info', title:'What to do when something seems suspicious', guide:'Four steps that stop most fraud.',
      body:'The warning signs are almost always the same: <b>great urgency</b>, <b>requests for money or data</b>, <b>a request to keep it secret</b> and <b>an unusual channel</b>.',
      visual:{type:'steps', items:[
        {icon:'✋', label:'Stop', text:'Urgency is the scammer\'s main tool. A few minutes\' pause won\'t hurt anything.'},
        {icon:'📱', label:'Check on another channel', text:'Call the person on the number you already know, not the one in the message.'},
        {icon:'🗣️', label:'Ask', text:'Ask a question only the real person can answer, or use your family\'s code word.'},
        {icon:'🚨', label:'Report it', text:'Tell your bank, the IT department or the authorities. At work, report it immediately, even if you\'ve already made a mistake.'}
      ]}},
    {t:'info', title:'The code word', guide:'A simple, extremely effective habit.',
      body:'Agree a <b>code word</b> with your family that only you know and that you never write down anywhere online. If someone calls “from” a relative and urgently asks for money, ask for the word. At work, the equivalent is a <b>firm rule</b>: no urgent payment is made without confirmation on a second channel.'},
    {t:'spot', q:'Tap the warning signs in this message', segments:['', {p:'Hi, it\'s me, Mum', hit:false}, '. ', {p:'My phone broke so I\'m texting from this number', hit:true}, '. ', {p:'I urgently need €500', hit:true}, ', ', {p:'don\'t tell Dad', hit:true}, '. ', {p:'Send it to the account below', hit:true}, '.'],
      explain:'The new number, the urgency, the request for money, the secrecy and the unknown account are the classic signs of fraud. The greeting itself isn\'t a sign, because anyone can write it. The right reaction: call Mum on her old number, or someone else in the family, before any transfer.'},
    {t:'spot', q:'A text message received today. Tap the signs of fraud', segments:['', {p:'TAX OFFICE:', hit:false}, ' ', {p:'You are due a refund of €85.', hit:true}, ' ', {p:'Confirm your card details', hit:true}, ' ', {p:'within 24 hours', hit:true}, ' at ', {p:'taxoffice-refunds.com.', hit:true}],
      explain:'The sender name proves nothing: any name can appear in a text message, including “Tax Office” or your bank\'s name. The real signs are money promised out of the blue, the request for card details, the short deadline and an address that isn\'t the official website. Tax authorities don\'t ask for card details by text message. If in doubt, log in to your online tax account yourself, not through the link.'},
    {t:'sort', q:'Legitimate or attempted fraud?', buckets:['✅ Legitimate','🚩 Fraud'], items:[
      {text:'A clip of a well-known TV presenter: “the AI platform doubled my money in 30 days”', b:1},
      {text:'An “AI trading bot” that guarantees 3% profit a day', b:1},
      {text:'A courier asks you to pay €1.99 via a link to deliver your parcel', b:1},
      {text:'A “consultant” calls you on WhatsApp and asks you to install an app so they can help you', b:1},
      {text:'Your bank\'s app, which you opened yourself, shows you a payment notification', b:0},
      {text:'You call your bank on the number on the back of your card to check a message', b:0}],
      explain:'Guaranteed profit doesn\'t exist in investing, and AI doesn\'t change that. Small amounts requested via a link are bait for your card details. “Remote assistance” apps give someone else control of your phone. What\'s safe has something in common: you started the contact, on a channel you already knew.'},
    {t:'mcq', q:'You get a call in your boss\'s voice, urgently asking for a bank transfer. What do you do?', options:['Make the transfer, it\'s his voice','Hang up and call him back on the number you know, or check on another channel','Ask for the account details by text message','Wait for him to call again'], answer:1,
      feedback:['Voices can be cloned. A voice is no longer sufficient proof.','Exactly. Checking on a separate channel stops most fraud.','You\'d still be on the scammer\'s channel.','The scammer may come back with even more pressure.'],
      explain:'Voice cloning has become cheap and accessible, so a familiar voice no longer proves who someone is. A call back, on the number you already have, takes a minute. A real boss won\'t mind that you checked, and many organisations already have a two-channel confirmation rule.'},
    {t:'tf', q:'A video in which a well-known person recommends an investment proves the recommendation is real.', answer:false,
      explain:'Fake videos of public figures (TV presenters, business people, politicians) are among the most widespread online scams. They can be very convincing. Genuine investment advice doesn\'t come through viral ads promising guaranteed returns.'},
    {t:'recap', points:['AI makes fraud more convincing: cloned voices, fake videos, perfect phishing.','Warning signs: urgency, money or data, secrecy, an unusual channel.','Stop, check on another channel, ask, report.','Guaranteed profits “with AI” and links to pay small fees are fraud attempts, whoever appears to recommend them.']}
  ]}
  ]
},
{
  id: 'm7', title: 'The AI Act in plain words', zone: 'The Temple of Rules', subtitle: 'The European rules, in brief', color: '#0E6B4F', icon: 'scale',
  lessons: [
  { id: 'm7l1', title: 'What the AI Act is', steps: [
    {t:'info', title:'The European regulation on AI', guide:'Tap each item to learn the essentials.',
      body:'The <b>AI Act</b> is Regulation (EU) 2024/1689 on artificial intelligence, the world\'s first comprehensive set of rules for AI. It entered into force in August 2024 and applies in stages. In July 2026 it was amended by Regulation (EU) 2026/1744, known as the “Digital Omnibus”.',
      visual:{type:'reveal', layout:'grid', items:[
        {icon:'📜', label:'What it is', text:'A European Union regulation that sets rules for developing and using AI systems, according to risk.'},
        {icon:'🇪🇺', label:'Applies directly', text:'As a regulation, it applies directly in every member state, with no national law needed to transpose it. National law only settles implementation matters, such as the competent authorities.'},
        {icon:'👥', label:'Who it\'s for', text:'Those who create AI systems (providers) and organisations that use them in their work (deployers), including public institutions.'},
        {icon:'🌍', label:'Outside the EU too', text:'It also applies to companies outside the EU if their systems are used in the Union.'},
        {icon:'🔄', label:'Amended in 2026', text:'The “Digital Omnibus” postponed the deadlines for high-risk systems, reworded the AI literacy obligation and added new prohibitions.'},
        {icon:'💶', label:'Fines', text:'For prohibited practices, fines can reach €35 million or 7% of annual worldwide turnover.'}
      ]}},
    {t:'info', title:'The central idea: risk', guide:'Tap each level of the pyramid.',
      body:'The regulation doesn\'t treat all AI applications the same way. The greater the risk to people\'s safety and rights, the stricter the rules. A spam filter and a system that selects job candidates don\'t have the same obligations. You\'ll see the pyramid in detail in the next lesson.',
      visual:{type:'reveal', layout:'pyramid', items:[
        {label:'Unacceptable risk', text:'Prohibited. For example, social scoring of citizens.'},
        {label:'High risk', text:'Allowed, with strict obligations. For example, AI used in recruitment.'},
        {label:'Limited risk', text:'Transparency obligations. For example, chatbots.'},
        {label:'Minimal risk', text:'No new obligations. For example, spam filters.'}
      ]}},
    {t:'info', title:'The timeline, in brief', guide:'Tap each stage.',
      body:'The rules take effect one after another. The dates below include the 2026 amendments.',
      visual:{type:'reveal', layout:'timeline', items:[
        {icon:'🚫', label:'February 2025', text:'The prohibitions and the AI literacy obligation apply.'},
        {icon:'🧠', label:'August 2025', text:'The rules for general-purpose AI models, the ones behind chatbots, apply.'},
        {icon:'🏷️', label:'August 2026', text:'The transparency obligations apply: chatbots say they are AI, deepfakes are labelled.'},
        {icon:'⛔', label:'December 2026', text:'The new prohibitions added in 2026 apply, on fake intimate content and child sexual abuse material.'},
        {icon:'⚠️', label:'December 2027', text:'The rules for high-risk systems in areas such as recruitment, education and lending apply.'},
        {icon:'🏭', label:'August 2028', text:'The rules for AI built into regulated products, such as medical devices or machinery, apply.'}
      ]}},
    {t:'tf', q:'The AI Act only applies in a member state after its parliament adopts a separate law.', answer:false,
      explain:'EU regulations apply directly in all member states, from the date set in the text, with no transposition. Parliaments and governments can only settle implementation matters, such as which authorities supervise and the procedures for penalties. The obligations themselves come directly from the regulation.'},
    {t:'mcq', q:'What are the rules in the AI Act based on?', options:['The size of the company making the AI','The level of risk of the use','The country where the system was created','The price of the app'], answer:1,
      feedback:['Size only matters for some details, such as the cap on fines.','Exactly. The risk-based approach is the backbone of the regulation.','It also applies to systems created outside the EU if they are used here.','Price has nothing to do with it.'],
      explain:'The same technology can have different obligations depending on how it\'s used. A language model that writes headline ideas is minimal risk, but the same kind of model used to assess job candidates is high risk. What counts is the use, not the technology itself.'},
    {t:'tf', q:'The rules for high-risk AI systems used in recruitment apply from December 2027.', answer:true,
      explain:'The original deadline was 2 August 2026. The 2026 amendment moved it to 2 December 2027 for high-risk systems in areas such as employment, education, lending or essential public services. The prohibitions, on the other hand, have applied since February 2025.'},
    {t:'recap', points:['The AI Act is Regulation (EU) 2024/1689 and applies directly in every member state.','The rules depend on the level of risk of the use.','It applies in stages between 2025 and 2028, with deadlines amended in 2026.']}
  ]},
  { id: 'm7l2', title: 'The four risk levels', steps: [
    {t:'info', title:'The risk pyramid, in detail', guide:'Tap each level.',
      body:'Each level has a different regime. Most of the apps you use every day are at the base of the pyramid, but those at the top can directly affect people\'s lives.',
      visual:{type:'reveal', layout:'pyramid', items:[
        {label:'Unacceptable risk: prohibited', text:'Practices considered incompatible with EU values: social scoring, manipulation that exploits vulnerabilities, emotion recognition at work or in schools, with narrow exceptions.'},
        {label:'High risk: strict obligations', text:'Systems that influence important decisions about people: recruitment and employee evaluation, assessment in education, granting credit, access to essential public services.'},
        {label:'Limited risk: transparency', text:'People must know they are interacting with AI or that content is artificially generated: chatbots, deepfakes.'},
        {label:'Minimal risk: no new obligations', text:'Spam filters, film recommendations, games, grammar checkers. The vast majority of applications.'}
      ]}},
    {t:'info', title:'What is prohibited', guide:'Tap each prohibited practice.',
      body:'The prohibitions have applied since February 2025. The 2026 amendment added two new prohibitions, applying from December 2026.',
      visual:{type:'reveal', layout:'grid', items:[
        {icon:'🎭', label:'Manipulation', text:'Subliminal or manipulative techniques that distort people\'s behaviour and can harm them.'},
        {icon:'🎯', label:'Exploiting vulnerabilities', text:'Systems that take advantage of someone\'s age, disability or social and economic situation.'},
        {icon:'📊', label:'Social scoring', text:'Rating people by their behaviour or personal traits, leading to unjustified unfavourable treatment.'},
        {icon:'😐', label:'Emotions at work and school', text:'Recognising the emotions of employees or pupils, except for medical or safety reasons.'},
        {icon:'📷', label:'Scraping faces', text:'Building facial recognition databases by untargeted scraping of images from the internet or cameras.'},
        {icon:'⛔', label:'New from December 2026', text:'Systems designed to generate fake intimate images of real people without consent, or child sexual abuse material.'}
      ]}},
    {t:'info', title:'Who has high-risk obligations', guide:'The difference between who creates and who uses.',
      body:'The regulation splits the obligations between the <b>provider</b> (who creates the system) and the <b>deployer</b> (the organisation that uses it). A council or a company using a high-risk system has its own obligations, even if it didn\'t create it. Public institutions must also assess the impact on fundamental rights before use.',
      visual:{type:'compare',
        left:{icon:'🏗️', title:'The provider', lines:['Quality data','Technical documentation','Risk assessment','Enables human oversight','Registers the system']},
        right:{icon:'🏢', title:'The deployer', lines:['Uses it as instructed','Oversight by trained people','Monitors how it works','Informs affected employees','Keeps the system\'s logs']}}},
    {t:'sort', q:'Game: put each system on the right level of the pyramid', buckets:['🟥 Prohibited','🟧 High risk','🟨 Transparency','🟩 Minimal risk'], items:[
      {text:'Social scoring of citizens', b:0},{text:'AI that screens CVs', b:1},{text:'A chatbot on a council\'s website', b:2},{text:'Spam filter', b:3},
      {text:'Recognising pupils\' emotions in class', b:0},{text:'AI that decides whether to grant a loan', b:1},{text:'A realistic AI-generated video', b:2},{text:'Grammar checker', b:3}
    ], explain:'The key question is: what could happen to a person because of this system? If it seriously violates their rights, it\'s prohibited. If it influences an important decision about them (a job, a loan, a grade), it\'s high risk. If they could be misled about what\'s real, it\'s transparency. Otherwise, minimal risk.'},
    {t:'mcq', q:'A credit score calculated by a bank with AI and citizens\' “social score” are:', options:['The same thing, both prohibited','Different: social scoring is prohibited, credit scoring is high risk','Both allowed with no rules','Both minimal risk'], answer:1,
      feedback:['A common confusion, but the regulation treats them differently.','Exactly. Credit scoring is allowed, but with strict obligations.','Social scoring is prohibited, and lending has strict rules.','Both can seriously affect people\'s lives.'],
      explain:'Social scoring rates people in general, by behaviour or traits, and treats them unfavourably in contexts other than the one where the data was collected. That\'s why it\'s prohibited. Assessing creditworthiness for a loan has a precise, legitimate purpose, but it affects access to money, so it\'s allowed as high risk, with strict obligations.'},
    {t:'tf', q:'As a rule, the AI Act prohibits recognising employees\' emotions in the workplace.', answer:true,
      explain:'The prohibition has applied since February 2025 and covers workplaces and educational institutions. The exceptions are limited to medical or safety reasons, for example detecting tiredness in a professional driver. A system that “measures” how satisfied or attentive employees are doesn\'t fall under the exceptions.'},
    {t:'recap', points:['Four levels: prohibited, high risk, transparency, minimal risk.','The prohibitions have applied since 2025, with two new ones from December 2026.','For high risk, both the provider and the organisation using the system have obligations.']}
  ]},
  { id: 'm7l3', title: 'Transparency and AI literacy', steps: [
    {t:'info', title:'The right to know', guide:'Tap each transparency obligation.',
      body:'The transparency obligations apply from <b>2 August 2026</b>. Their aim: people must know when they are interacting with AI and when content has been generated or manipulated artificially.',
      visual:{type:'reveal', layout:'grid', items:[
        {icon:'💬', label:'Chatbots', text:'They must tell people they are talking to an AI system, unless it\'s obvious from the context.'},
        {icon:'🏷️', label:'Generated content', text:'Providers must mark generated text, images, audio and video in a format that can be detected automatically.'},
        {icon:'🎭', label:'Deepfakes', text:'Anyone publishing generated or manipulated images, audio or video that look real must say they are artificial.'},
        {icon:'📰', label:'Texts of public interest', text:'AI-generated texts published to inform the public must be labelled, unless a person has reviewed them and taken editorial responsibility.'}
      ]}},
    {t:'info', title:'AI literacy (Article 4)', guide:'This is the obligation that concerns you most directly as an employee.',
      body:'Since <b>February 2025</b>, organisations that provide or use AI systems must take measures to ensure their staff\'s AI literacy.<br><br>The 2026 amendment reworded the article: organisations must <b>take measures that support the development</b> of AI knowledge, taking into account each person\'s experience, training and role, without guaranteeing a particular individual level. The obligation remains, and the organisation must be able to show what it has done.'},
    {t:'info', title:'The models behind chatbots', guide:'The obligations of the big AI companies.',
      body:'Since <b>August 2025</b>, companies that develop <b>general-purpose AI models</b> (the models that ChatGPT, Claude, Gemini and others are built on) have their own obligations. These obligations don\'t fall on you as a user.',
      visual:{type:'compare',
        left:{icon:'🏗️', title:'The model provider', lines:['Technical documentation','Copyright policy','Public summary of training data','Extra assessments for very powerful models']},
        right:{icon:'🏢', title:'The organisation using it', lines:['AI literacy for staff','Transparency towards the public','Internal rules of use','Extra obligations for high risk']}}},
    {t:'sort', q:'Whose obligation is it?', buckets:['🏗️ The model provider','🏢 The organisation using AI'], items:[
      {text:'The public summary of training data', b:0},{text:'The copyright policy', b:0},{text:'The model\'s technical documentation', b:0},
      {text:'AI literacy measures for employees', b:1},{text:'Telling visitors that a chatbot answers on the website', b:1},{text:'Human oversight of a recruitment system', b:1}
    ], explain:'Providers are responsible for how the model is built and documented. Organisations are responsible for how they use it: they train their people, inform the public and oversee high-risk systems. A council that puts a chatbot on its website doesn\'t have to document the model, but it must make sure people know they\'re talking to an AI.'},
    {t:'mcq', q:'What does “AI literacy” mean?', options:['Knowing how to program an AI','Enough knowledge to use AI in an informed way, understanding the opportunities and risks','Reading the whole regulation','Having a computer science degree'], answer:1,
      feedback:['No programming is needed.','Exactly. It\'s about informed, responsible use.','The regulation doesn\'t require that of employees.','No degree is needed.'],
      explain:'AI literacy means knowing what an AI tool does and doesn\'t do, where it makes mistakes, how to check results, which data you mustn\'t enter and which rules apply. The level needed depends on the role: someone who uses a chatbot for e-mails needs different knowledge from someone who oversees a recruitment system.'},
    {t:'tf', q:'The AI Act prohibits using chatbots at work.', answer:false,
      explain:'The regulation doesn\'t prohibit chatbots. It requires them to be used in an informed and transparent way: staff should be trained, and the public should know when they\'re talking to an AI. The obligations only become stricter if a chatbot is used for high-risk decisions, for example to assess candidates.'},
    {t:'recap', points:['From August 2026: chatbots say they are AI, and deepfakes are labelled.','Article 4: organisations take measures that support their staff\'s AI literacy.','Model providers have had their own obligations since August 2025.']}
  ]},
  { id: 'm7l4', title: 'Final review', steps: [
    {t:'info', title:'You\'ve reached the end of the jungle', guide:'Just a little more and the certificate is yours.',
      body:'Next come a few exercises covering the whole journey: from how a chatbot works to the European rules. After them you can download your <b>certificate</b>.<br><br>What you\'ve covered here is the foundation of AI literacy: what AI is, how to work with it, where it goes wrong, how to protect your data and what the law says.'},
    {t:'mcq', q:'How does a chatbot build its answer?', options:['It looks the answer up in an encyclopaedia','It predicts, word by word, the most likely continuation','It asks a human operator','It copies the first Google result'], answer:1,
      feedback:['It doesn\'t consult an encyclopaedia, it generates text.','Exactly. Both its fluency and its hallucinations come from this mechanism.','The answers are generated automatically.','Even when it searches the internet, the final answer is generated.'],
      explain:'This mechanism explains almost everything you\'ve learned: why it\'s fluent, why it can invent details, why it doesn\'t know the latest news, why it answers differently from one attempt to the next and why it must be checked.'},
    {t:'order', q:'Put a responsible working session with AI in order', items:['Write a prompt with context, task and format','Remove personal or confidential data','Read the answer critically and ask for adjustments','Check the facts in official sources','Take responsibility for the final text'],
      explain:'Notice that protecting data comes before sending the document, not after. Checking the facts and taking responsibility for the result stay at the end, with you. In short, it\'s the whole course in a single list.'},
    {t:'spot', q:'Tap the problems in this way of working', segments:['Alex ', {p:'pasted the list of beneficiaries\' names and ID numbers into the free chatbot', hit:true}, ', ', {p:'asked for a table with the total amounts', hit:false}, ', ', {p:'copied the total straight into the report without checking it', hit:true}, ' and ', {p:'cited “Law No. 482/2019” suggested by the AI without looking it up', hit:true}, '.'],
      explain:'Three mistakes from three modules: personal data in a public tool (module 6), a total calculated in text and not checked (module 4) and a law not looked up in the official source (module 5). Asking for a table, on the other hand, is a perfectly reasonable use of AI.'},
    {t:'mcq', q:'What do you do before asking for help with a client\'s real case?', options:['Paste the whole document','Anonymise the data or use the tool your organisation has approved','Send only the ID number','Nothing special'], answer:1,
      feedback:['The client\'s data would end up with an external provider.','Exactly. You protect both the person and the organisation.','The ID number is exactly what mustn\'t be sent.','The risk to the data is real.'],
      explain:'You have two safe routes: remove everything that identifies the person (name, ID number, address, unique details) or work in the tool your organisation has approved and has contractual safeguards for. The client\'s problem can almost always be solved without their identity.'},
    {t:'match', q:'Match each term with its definition', pairs:[['Hallucination','Invented information presented as true'],['Deepfake','A fake voice, image or video created with AI'],['Bias','Prejudice picked up from data'],['Prompt','The message you write to the AI']],
      explain:'These four terms sum up the main challenges: how you ask (prompt), what AI can invent (hallucination), what it picks up from data (bias) and how it can be used to deceive (deepfake). Anyone who understands them uses AI far more safely than most users.'},
    {t:'tf', q:'For an organisation, employees\' AI literacy is a legal obligation, not just a recommendation.', answer:true,
      explain:'Article 4 of the AI Act has applied since February 2025 to all organisations that provide or use AI systems. Since 2026 it has been worded as an obligation to take measures that support the development of AI knowledge, tailored to each person\'s role. A documented training programme is the simplest way to meet it.'},
    {t:'recap', points:['A chatbot generates plausible text: you guide it with good prompts and check it.','Protect data before you send anything, not after.','The AI Act requires informed, transparent use and, for high risk, human oversight.']}
  ]}
  ]
}
];
