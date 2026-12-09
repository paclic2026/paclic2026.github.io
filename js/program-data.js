window.PACLIC_PROGRAM = {
 "updated": "December 10, 2026",
 "days": [
  {
   "id": 1,
   "label": "Day 1",
   "weekday": "Thursday",
   "date": "2026-12-10",
   "dateLabel": "December 10",
   "slots": [
    {
     "kind": "event",
     "start": "08:00",
     "end": "08:45",
     "title": "Registration & Badge Collection",
     "room": "Main Foyer"
    },
    {
     "kind": "ceremony",
     "start": "08:45",
     "end": "09:00",
     "title": "PACLIC 40 Opening Ceremony",
     "room": "Main Auditorium"
    },
    {
     "kind": "keynote",
     "start": "09:00",
     "end": "10:00",
     "title": "Keynote Speaker I",
     "room": "Main Auditorium",
     "speaker": "Wei Lu",
     "affiliation": "College of Computing & Data Science, Nanyang Technological University, Singapore",
     "chair": "Dr. Chu-Ren Huang",
     "chairAffiliation": "The Hong Kong Polytechnic University",
     "talk": "Expansion and Contraction: What It Means to Reason in Language Models",
     "abstract": "Today's language models reason by producing text, which makes a chain of thought a linguistic artifact as much as a computational one. Reasoning in language involves two movements: expansion, which generates and pushes forward, and contraction, which prunes what is wrong and pulls back what has drifted. Contraction in this sense is not the pruning an external search procedure performs over candidate paths; it is something the model has to carry out in the medium it reasons in — as language, in the middle of generation. Expansion on its own can still arrive at a correct answer; what it cannot do is arrive there reliably, or know that it has. My argument is that a model can be far stronger in one movement than in the other, and that some reasoning failures are failures of this balance rather than of knowledge or scale. Small models make the imbalance more visible. Our work shows that training a small model on long reasoning chains often costs it much of its original ability, and that adding more data does not reliably bring that ability back. A large model has the spare capacity to carry an unpruned chain and still land on the right answer; a small one cannot. I will offer an explanation for this, and use it to raise a question I don't think we have answered: whether the two movements are acquired in the same way, or whether contraction has to be learned separately, under conditions we are not currently providing.\n\nThe second movement leaves traces in language. Models hesitate, revise, hedge, and declare a step wrong — recognizable linguistic forms whose functions were described long before they turned up in reasoning traces. Whether a model's use of such a form carries the function it appears to carry is an open question. In practice the question has been sidestepped rather than answered, because the work has been delegated: a verifier decides which paths are wrong, a length budget decides when to stop. I will describe what happens when those decisions are handed back to the model: what it acquires, what it fails to acquire, and what conditions seem to make the difference between the two. If this picture is right, much of what we currently measure as reasoning ability is expansion assessed under borrowed supervision, and the question that belongs at the centre is the harder one: how a model comes to contract on its own."
    },
    {
     "kind": "break",
     "start": "10:00",
     "end": "10:30",
     "title": "Coffee Break",
     "room": "Lobby / B2 Registration Desk"
    },
    {
     "kind": "sessions",
     "start": "10:30",
     "end": "12:10",
     "title": "Parallel Sessions",
     "sessions": [
      {
       "code": "1M",
       "title": "Natural Language Processing",
       "room": "Main Auditorium",
       "papers": [
        {
         "id": "4",
         "title": "DART-VTC: Drift-Aware Replay and Temporal Adaptation for Large-Scale Vietnamese Topic Classification",
         "authors": "Phuoc Tran, Bao Nhan Chau, Tam Khoi Tran"
        },
        {
         "id": "36",
         "title": "ViAIGS: A Benchmark Dataset for Detecting AI-Generated Vietnamese Text on Social Media",
         "authors": "Ngoc Nhu-Hong Ho, Khang Huy Mai, Trang Hong Pham, Vy Hoang Nguyen, Hoang Xuan Ha, Tin Huynh, Ngan Luu-Thuy Nguyen"
        },
        {
         "id": "89",
         "title": "The Tokenization Tax: Measuring Production Impact of Token Over-Consumption in Open-Source LLMs for Vietnamese-Language Workloads",
         "authors": "Tuan Anh Do"
        },
        {
         "id": "292",
         "title": "PhoPunct: A Large-Scale Benchmark of Transformer Architectures for Vietnamese Punctuation Restoration",
         "authors": "Khoa D. Nguyen, Thai Bao Huynh, Binh T. Nguyen"
        }
       ],
       "chair": "Po-Ya Angela Wang",
       "chairAffiliation": "National Taiwan University"
      },
      {
       "code": "1A",
       "title": "Morphosyntax & Language Documentation",
       "room": "Conference Room 1",
       "papers": [
        {
         "id": "25",
         "title": "The Absolutive Case in Tëduray Bato-Bato, President Roxas, Cotabato: A Morphosyntactic Analysis of Nominals and Pronominals",
         "authors": "Jerson Catoto, James Frollan Villanueva, Fairodze Alabat, Joveth Jay Montaña, Geoffrey Marfa"
        },
        {
         "id": "78",
         "title": "The Consonant System of Maguindanaon Taw sa Laya: A Descriptive Phonological Sketch",
         "authors": "Bai Donna S. Aliman, Saima S. Maulana, Glyn G. Magbanua, Bainera K. Dalgan, Almira B. Menson, Baisoraya S. Parcon"
        },
        {
         "id": "99",
         "title": "Descriptions of Iranun Discourse Particles: A Preliminary Study",
         "authors": "King Arman Calingasan, Joe Harvey Mato"
        },
        {
         "id": "185",
         "title": "The Verbal Morphology of Maguindanaon–Laya: An Analysis of Morphological Affixation",
         "authors": "Lizziewin Otero, Junzo Vito Hiratsuka, Joveth Jay Montaña, Jerson Catoto, Geoffrey Marfa"
        }
       ],
       "chair": "Philip Rentillo",
       "chairAffiliation": "De La Salle University"
      },
      {
       "code": "1B",
       "title": "Cognitive Modeling & Psycholinguistics",
       "room": "B113-2",
       "papers": [
        {
         "id": "96",
         "title": "From Monosyllabification to Morpheme Stacking: Morphological Productivity and Lexical Encoding in Korean Online Neologisms",
         "authors": "Hye-Won Choi, Hailee Yoon, Julie Seunghye Ryu, Ji-Myoung Choi"
        },
        {
         "id": "102",
         "title": "Do LLMs Reason Like Humans? Evidence from Acceptability Ratings in Korean Active and Passive Constructions",
         "authors": "Chanyoung Lee, Soo-Hwan Lee, Gyu-Ho Shin"
        },
        {
         "id": "107",
         "title": "Distributional Rigidity vs. Cognitive Equilibrium: Human Good-Enough Processing Meets LLM Surprisal in Korean",
         "authors": "Gyu-Ho Shin, Hakyung Sung"
        },
        {
         "id": "109",
         "title": "Prominence-Driven Attraction Without Working Memory? Evaluating GPT Surprisal and Attention in Korean Subject Honorification",
         "authors": "Nayoung Kwon, Seongmin Mun, Gyu-Ho Shin"
        }
       ],
       "chair": "Po-Heng Chen",
       "chairAffiliation": "National Taiwan University"
      }
     ]
    },
    {
     "kind": "break",
     "start": "12:10",
     "end": "13:00",
     "title": "Lunch Break & Poster Setup",
     "room": ""
    },
    {
     "kind": "posters",
     "start": "13:00",
     "end": "13:50",
     "title": "Poster Session 1",
     "theme": "Linguistics, Cognition & Multilingual Studies",
     "room": "Main Corridor (大走廊)",
     "posters": [
      {
       "board": "P1-02",
       "id": "8",
       "title": "To Generate or to Encode? Comparing AI Architectures for Graded Vocabulary Assessment",
       "authors": "Atsushi Nakanishi"
      },
      {
       "board": "P1-03",
       "id": "31",
       "title": "The Locus of Counterfactual Marking: Typological Evidence from Vietnamese and Korean",
       "authors": "Jiyoung Choi, Huy Linh Dao"
      },
      {
       "board": "P1-04",
       "id": "56",
       "title": "Monte Carlo Simulations Reveal Evidence for Homophony Avoidance in Two Chinese Languages",
       "authors": "Andrei Munteanu, Yu-An Lu"
      },
      {
       "board": "P1-05",
       "id": "63",
       "title": "Emerging Patterns of Rhotic Variation in Filipino Gen Z Speech: An Acoustic Analysis",
       "authors": "Neil Jefferson Serac, Patricia May Garcia, AP Bazar"
      },
      {
       "board": "P1-07",
       "id": "86",
       "title": "Eye-Movement Adaptation to Global and Local Reading Goals in Chinese Text Comprehension: The Role of Hyperactivity",
       "authors": "Yajie Hu, Eric Wang, Xiaofei Hu, Jingjing Zhao"
      },
      {
       "board": "P1-08",
       "id": "94",
       "title": "Setting the Stage: A Comparative Analysis of Lexical Introductions Across Academic Levels in Live Classrooms",
       "authors": "Lemuel Fontillas"
      },
      {
       "board": "P1-09",
       "id": "104",
       "title": "Subjecthood and Case Ellipsis in Korean: Evidence from Noncanonical Case Marking Constructions",
       "authors": "Hyeonjoon Park"
      },
      {
       "board": "P1-10",
       "id": "135",
       "title": "Construction and Analysis of the First-meeting Conversation Corpus: The Relationship Between Question and Continuance of Dialogue",
       "authors": "Amika Chino, Takehiro Teraoka"
      },
      {
       "board": "P1-11",
       "id": "164",
       "title": "A-Movement, Relativized Minimality, and Box Theory",
       "authors": "Satoru Kanno, Takaaki Hirokawa"
      },
      {
       "board": "P1-12",
       "id": "202",
       "title": "Technology Integration in an English Medium Early Childhood Classroom: A Case Study in Indonesia",
       "authors": "Irfan Rifai, Yuki Tirtasari"
      },
      {
       "board": "P1-13",
       "id": "234",
       "title": "Improving Cross-lingual Word Representations for Burmese via Contextual Embedding Alignment and Transfer-Language Selection",
       "authors": "Hsu Nyeint Thu, Aye Hninn Khine, Santitham Prom-on"
      },
      {
       "board": "P1-14",
       "id": "257",
       "title": "Expectation, Discourse Action, and Stance in Singlish wor and lor: Human Judgment vs. Large Language Models",
       "authors": "Xueyi Wen, Emmanuele Chersoni, Jingxia Lin, Hongzhi Xu"
      },
      {
       "board": "P1-15",
       "id": "277",
       "title": "Detecting Intertextual Links to Japanese Waka in Narrative Texts Using RAG",
       "authors": "Ryusei Kanauchi, Kanako Komiya"
      },
      {
       "board": "P1-17",
       "id": "291",
       "title": "Entanglement without Error: Structural Integration and Repair in Tagalog–English Code-Switching",
       "authors": "Jomarey Fernandez"
      },
      {
       "board": "P1-18",
       "id": "296",
       "title": "Investigating Semantic Similarity’s Role in Word Analogies",
       "authors": "Ramazan Bahrami, Ramin Yahyapour"
      },
      {
       "board": "P1-19",
       "id": "299",
       "title": "Where Does the Asymmetry Enter? Staging a Fairness Audit Across a Fused Multimodal Moderation Pipeline",
       "authors": "Kardelen Subaşı, Jarosław A. Chudziak"
      },
      {
       "board": "P1-20",
       "id": "306",
       "title": "Language Choice as Social Signal: Code-Switching Preferences in Large Language Models",
       "authors": "Yin Jou Huang, Ariana Inzunza Landeros"
      }
     ]
    },
    {
     "kind": "sessions",
     "start": "14:00",
     "end": "15:40",
     "title": "Parallel Sessions",
     "sessions": [
      {
       "code": "2M",
       "title": "Psycholinguistics & Phonetics",
       "room": "Main Auditorium",
       "papers": [
        {
         "id": "21",
         "title": "Pseudowords as probes: Large Language Models show little of the sublexical sensitivity that governs human pseudoword processing",
         "authors": "Jing Chen, Giulia Loca, Simona Amenta, Marco Marelli"
        },
        {
         "id": "127",
         "title": "Productive Chinese Orthographic Knowledge across Judgment, Confidence, and Recognition Memory",
         "authors": "Yue Shi Yang"
        },
        {
         "id": "226",
         "title": "Music Training Does Not Facilitate Cantonese Lexical Tone Normalization: Evidence from Vocalists and Instrumentalists",
         "authors": "Yujia Tian, Yanyuan Ye, Ran Tao"
        },
        {
         "id": "288",
         "title": "Dissociating Accent Violations in Tokyo Japanese Compounds: Evidence from ERP Components",
         "authors": "Tzu-Yin Chen, Chuyu Huang, Yuki Kobayashi, Aine Ito, Takane Ito, Yuki Hirose"
        }
       ],
       "chair": "Chenhao Chiu",
       "chairAffiliation": "National Taiwan University"
      },
      {
       "code": "2A",
       "title": "Multilingual NLP & Evaluation",
       "room": "Conference Room 1",
       "papers": [
        {
         "id": "100",
         "title": "CJK Representation across arXiv Papers, Hugging Face Datasets, and Models",
         "authors": "Dasol Choi, DongGeon Lee, Dokyoon Yoon, Youngsook Song"
        },
        {
         "id": "136",
         "title": "myFineNER: A Fine-Grained Burmese NER Benchmark with Transformer Models and Multilingual LLM Evaluation",
         "authors": "Hein Min Thu, Phoo Phoo Thit, Pyae Bhone Moe, Aye Hninn Khine"
        },
        {
         "id": "276",
         "title": "JFANToM: A Manually Created Theory-of-Mind Benchmark for Japanese Dialogue",
         "authors": "Ayumi Harada, Haruhisa Iseno, Shinnosuke Takamichi, Tetsuji Ogawa, Ryuichiro Higashinaka"
        }
       ],
       "chair": "Chooi Ling Goh",
       "chairAffiliation": "The University of Kitakyushu"
      },
      {
       "code": "2B",
       "title": "Sociolinguistics & Discourse",
       "room": "B113-2",
       "papers": [
        {
         "id": "13",
         "title": "Reconstructing the Strongman Mythos: A Critical Discourse Analysis of Algorithmic Narratives, Collective Memory, and Media Literacy in Post-Truth Philippines",
         "authors": "Regine Ann Manabat"
        },
        {
         "id": "105",
         "title": "Understanding Interpretation Difficulty in Harmful Online Communication: Insights from Cybercrime Communities",
         "authors": "Tomohiro Okatsu, Naoki Takada, Yin Min Pa Pa, Katsunari Yoshioka, Tatsunori Mori"
        },
        {
         "id": "118",
         "title": "When Taste Expresses Emotion: Distinctive Patterns in Sinhala",
         "authors": "Jiajuan Xiong"
        },
        {
         "id": "121",
         "title": "Gendered Prosody in Taiwan Mandarin: A Sociolinguistic Analysis of Tonal Prominence and Rhythmic Sequences",
         "authors": "Zuzana Pospechova, David Uher"
        }
       ],
       "chair": "Leah Gustilo",
       "chairAffiliation": "De La Salle University"
      }
     ]
    },
    {
     "kind": "break",
     "start": "15:40",
     "end": "16:30",
     "title": "Coffee Break & Mingle",
     "room": "Lobby / B2 Registration Desk"
    },
    {
     "kind": "social",
     "start": "17:30",
     "end": "20:00",
     "title": "Welcome Dinner (Conference Banquet)",
     "room": "Caesar Metro Taipei (台北凱達大飯店), Longshan Temple MRT Station",
     "link": {
      "text": "Caesar Metro Taipei (台北凱達大飯店)",
      "url": "https://www.google.com/maps/place/Caesar+Metro+Hotel+Taipei/@25.0332541,121.4998939,17z/data=!3m1!4b1!4m9!3m8!1s0x3442a9ae539e7d53:0x766f0f78749089a8!5m2!4m1!1i2!8m2!3d25.0332541!4d121.4998939!16s%2Fg%2F11dyzchj1p!18m1!1e1"
     }
    }
   ]
  },
  {
   "id": 2,
   "label": "Day 2",
   "weekday": "Friday",
   "date": "2026-12-11",
   "dateLabel": "December 11",
   "slots": [
    {
     "kind": "event",
     "start": "08:15",
     "end": "09:00",
     "title": "Registration",
     "room": ""
    },
    {
     "kind": "keynote",
     "start": "09:00",
     "end": "10:00",
     "title": "Keynote Speaker II",
     "room": "Main Auditorium",
     "speaker": "Marie-Catherine de Marneffe",
     "affiliation": "UCLouvain, Belgium",
     "chair": "Dr. Shu-Kai Hsieh",
     "chairAffiliation": "National Taiwan University",
     "talk": "Understanding label variation through explanations",
     "abstract": "NLP researchers have increasingly acknowledged that humans often diverge in their interpretations of various NLP tasks, and that such variation should be captured if robust language understanding is to be achieved. In this talk, I will focus on analyzing label variation in the Natural Language Inference (NLI) task, in which, assuming the truth of a premise, one judges whether a hypothesis text is true, false, or undetermined. For instance, if one says: \"My friend often travels with a heavy suitcase\", can it be inferred that \"My friend often travels with a light suitcase\"? I will examine the sources of NLI label variation through explanations provided by humans and LLMs, arguing that, in the presence of variation, labels without explanations are not meaningful and that we need better measures to capture similarities of explanations."
    },
    {
     "kind": "break",
     "start": "10:00",
     "end": "10:30",
     "title": "Coffee Break",
     "room": "Lobby / B2 Registration Desk"
    },
    {
     "kind": "sessions",
     "start": "10:30",
     "end": "12:10",
     "title": "Parallel Sessions",
     "sessions": [
      {
       "code": "3M",
       "title": "Pragmatics & Discourse Analysis",
       "room": "Main Auditorium",
       "papers": [
        {
         "id": "129",
         "title": "Controlled Pragmatic Generation via LLM Agents: Boundary Conditions of Linguistic Strategies in Female Leadership Perception",
         "authors": "Yingqiu Ge, Jinghang Gu, Chu-ren Huang"
        },
        {
         "id": "172",
         "title": "Discourse-Boundary-Associated Representation Differences Before the Following Word in Autoregressive Language Models",
         "authors": "Hiromu Abe, Virach Sornlertlamvanich"
        },
        {
         "id": "237",
         "title": "An LLM-as-a-Judge Evaluation of LLMs’ Explanations for Interpreting Punchlines/Twist Endings in Narratives",
         "authors": "Jiashi Cheng, Takehito Utsuro"
        }
       ],
       "chair": "Hye-Won Choi",
       "chairAffiliation": "Ewha Womans University"
      },
      {
       "code": "3A",
       "title": "Corpus & Historical Linguistics",
       "room": "Conference Room 1",
       "papers": [
        {
         "id": "151",
         "title": "Finding Out-of-Inventory Sense Candidates in Diachronic Chinese Corpora: A Perturbation-Guided Study of qíng",
         "authors": "Wei-Ling Chen, Shu-Kai Hsieh"
        },
        {
         "id": "162",
         "title": "The Interaction Between Syntactic Positions and Interpretations: Experimental Evidence from Chinese Modals Neng, Keneng and Vietnamese Modal Có-thể",
         "authors": "Hong Thuong Ta"
        },
        {
         "id": "163",
         "title": "Probabilistic Constraints on Dative Alternation: A Comparative Corpus-Based Study of Mainland and Taiwan Mandarin",
         "authors": "Menghan Jiang, Chu-Ren Huang"
        },
        {
         "id": "295",
         "title": "Mapping the particle frames of Ancient Chinese: Statistical extraction and semantic analysis of an elusive discontinuous construction",
         "authors": "Ryan Ka Yau Lai"
        }
       ],
       "chair": "Yuzuki Tsukagoshi",
       "chairAffiliation": "The University of Tokyo"
      },
      {
       "code": "3B",
       "title": "Theoretical Syntax & Typology",
       "room": "B113-2",
       "papers": [
        {
         "id": "140",
         "title": "A Normalized Wiener Index for the Cross-Linguistic Comparison of Dependency Tree Shape",
         "authors": "Masanori Oya"
        },
        {
         "id": "153",
         "title": "Base-Rate Geometry and the Limits of Hierarchical Control: Greenberg’s U3 and U4 under Genealogical and Areal Control",
         "authors": "柔蘋 王"
        },
        {
         "id": "211",
         "title": "Learning Negative Concord Without Negative Concord: A Filtered-Corpus Training of GPT-2",
         "authors": "Chelsea Sunwoo Yun"
        },
        {
         "id": "281",
         "title": "Learning Segment Correspondences Matters More Than Phonological Features for Loanword Detection",
         "authors": "Tung-Le Pan"
        }
       ],
       "chair": "Emmanuele Chersoni",
       "chairAffiliation": "The Hong Kong Polytechnic University"
      }
     ]
    },
    {
     "kind": "break",
     "start": "12:10",
     "end": "13:00",
     "title": "Lunch Break & Poster Setup",
     "room": ""
    },
    {
     "kind": "posters",
     "start": "13:00",
     "end": "13:50",
     "title": "Poster Session 2",
     "theme": "Language Resources, Translation & Applications",
     "room": "Main Corridor (大走廊)",
     "posters": [
      {
       "board": "P2-01",
       "id": "35",
       "title": "ViNewsCred: A Vietnamese News Credibility Dataset for Fake News Detection",
       "authors": "Nghi Huynh-Xuan Nguyen, Thu Nguyen-Anh Dinh, Tiem Prong-Ma Tou, Trinh Thi-Hue Nguyen, Vy Tran-Phuong Nguyen, Tin Huynh, Ngan Luu-Thuy Ngan"
      },
      {
       "board": "P2-02",
       "id": "37",
       "title": "Residual Auditing of Deontic Force in Legal Translation: When Modal-Token Asymmetry Is a Detector Artifact",
       "authors": "Se Hoon Son, Sungbin Kim"
      },
      {
       "board": "P2-03",
       "id": "77",
       "title": "SundaBench: A Multidimensional Diagnostic Benchmark for Sundanese Language Understanding",
       "authors": "Irwan Setiawan, Kun-Ta Chuang, Hung-Yu Kao"
      },
      {
       "board": "P2-04",
       "id": "93",
       "title": "Hidden-State Distortion for Efficient Pseudo-Label Mining in Extremely Weakly Supervised Named Entity Recognition",
       "authors": "Haocheng Zhang, Kazuyuki Matsumoto"
      },
      {
       "board": "P2-05",
       "id": "125",
       "title": "Named Entity Recognition for Saraiki with Multilingual Transformers",
       "authors": "Muhammad Amin Nadim, Usman Nawaz, Raffaele Di fuccio, Muhammad junaid Iqbal, Emanuele Marsico"
      },
      {
       "board": "P2-06",
       "id": "146",
       "title": "Patent Claim Translation via Reinforcement Learning based on Length Awarded Alignment of Constituent Lines",
       "authors": "Hiroto Sakai, Haruto Azami, Takehito Utsuro, Masaaki Nagata"
      },
      {
       "board": "P2-07",
       "id": "177",
       "title": "Aligning the Japanese Word List by Semantic Principles with BabelNet: Challenges in Automatic Lexical Resource Alignment",
       "authors": "Shugo Kawasaki, Kanako Komiya, Sachi Kato, Masayuki Asahara"
      },
      {
       "board": "P2-08",
       "id": "181",
       "title": "GRIPS: An Empirical Study of Pre-SQL Grounding Information for SQL Generation",
       "authors": "Ekata Mitra, Yufei Kliebert, Kamalamalini Nagasundaram, Ameeta Agrawal"
      },
      {
       "board": "P2-09",
       "id": "186",
       "title": "Transfer Between Accent Notations in Vedic OCR: Learning Visual Conventions from Parallel Text",
       "authors": "Yuzuki Tsukagoshi, Ikki Ohmukai"
      },
      {
       "board": "P2-10",
       "id": "208",
       "title": "Multimodal Japanese Tsugaru-dialect spoken dialogue corpus with egocentric and exocentric perspectives",
       "authors": "Ryosuke Sakai, Shuting Jiang, Ao Guo, Shinnosuke Takamichi, Tetsuji Ogawa, Ryuichiro Higashinaka"
      },
      {
       "board": "P2-11",
       "id": "221",
       "title": "Rewriting Your Own Draft: When and Why It Helps in Document-Level Translation",
       "authors": "Huy Hien Vu, Van-Hien Tran, Masao Utiyama"
      },
      {
       "board": "P2-12",
       "id": "227",
       "title": "Do LLM Judges Value What Translators Do? Shift-Conditioned Comparison of Human and Machine Evaluation in English-to-Chinese Literary Translation",
       "authors": "Baoliang Zhu, Zicong Chen"
      },
      {
       "board": "P2-13",
       "id": "241",
       "title": "Enhancing Chinese-English Translation for Large Language Models with MWE-Aware Explanations",
       "authors": "Anzi Li, Xiaoying Chen, Shujie Jin, Hongzhi Xu"
      },
      {
       "board": "P2-14",
       "id": "251",
       "title": "JSTS-PreNeg: Japanese Semantic Textual Similarity Dataset for Evaluating Understanding Ability on Negative Prefixes",
       "authors": "Reiko Yuasa, Yoshihide Kato, Shigeki Matsubara"
      },
      {
       "board": "P2-15",
       "id": "270",
       "title": "A Multi-Annotator Dataset of STEM Question Difficulty and the Detection of Annotator Disagreement",
       "authors": "Yo Ehara"
      },
      {
       "board": "P2-16",
       "id": "278",
       "title": "Evaluating Korean NLI Models on Monotonicity and Negation",
       "authors": "Yunseong Choi, Seulkee Park, Jong-Bok Kim, Charmgil Hong"
      },
      {
       "board": "P2-17",
       "id": "279",
       "title": "ViQA-LoRABench: A Controlled Benchmark of Low-Rank Adapters for Vietnamese Question Answering",
       "authors": "Huy Dang Nhat, Long Ho Vuong Khanh, Huy To Quoc, Luan Nguyen Thanh, Bao Do Gia"
      },
      {
       "board": "P2-18",
       "id": "294",
       "title": "TangutLines: An Open Dataset and Benchmark for Line-level Tangut OCR",
       "authors": "Chia-Wei Lin, Longyu Zhang, Yue Ji, Tset-Min Vong"
      },
      {
       "board": "P2-19",
       "id": "300",
       "title": "Knowing Which, Not How Much: Language Models Order Party Positions They Cannot Place",
       "authors": "Yousef Attia, Jarosław A. Chudziak"
      },
      {
       "board": "P2-20",
       "id": "302",
       "title": "Empirical Data Augmentation and Cross-Domain Dynamics for English-Assamese Translation: Investigating Capacity Trade-offs in Low-Resource Settings",
       "authors": "Hemanta Baruah, Samir Kumar Borgohain, Ujjwal Biswas"
      }
     ]
    },
    {
     "kind": "keynote",
     "start": "14:00",
     "end": "15:00",
     "title": "Keynote Speaker III",
     "room": "Main Auditorium",
     "speaker": "Kathleen Rastle",
     "affiliation": "Royal Holloway, University of London, UK",
     "chair": "Dr. Marco Marelli",
     "chairAffiliation": "University of Milano-Bicocca",
     "talk": "Learning Morphemes in the Noisy Landscape of Natural Text",
     "abstract": "Most words across languages are formed by combining smaller meaningful units called morphemes. Morpheme knowledge provides a powerful heuristic for vocabulary growth and contributes to the efficiency of skilled reading. However, morphemes in many languages do not stand on their own, so their functions must be inferred from exposure to whole words. I will present findings from corpus linguistics, computational modelling, and behavioural research investigating how English affix morphemes are learned from large-scale text input. Results show that English affixes vary substantially in their frequency, in the ease with which they can be identified as combinatorial units, and in the consistency with which they signal meaning – and that these factors have important consequences for learning and processing. I will further show how the same approach can be applied to writing systems with very different morphologies including Chinese and Arabic. Overall, this work advances understanding of how linguistic knowledge is acquired in noisy, naturalistic environments over the extended timescale of reading acquisition."
    },
    {
     "kind": "sessions",
     "start": "15:10",
     "end": "16:25",
     "title": "Parallel Sessions",
     "sessions": [
      {
       "code": "4M",
       "title": "Language Resources & Social Computing",
       "room": "Main Auditorium",
       "papers": [
        {
         "id": "9",
         "title": "GenderVi: Probing Evidence Use and Abstention under Association Priors in Vietnamese Referent Gender Inference",
         "authors": "Van-Hien Tran, Huy Hien Vu, Hideki Tanaka, Masao Utiyama"
        },
        {
         "id": "18",
         "title": "A Novel Benchmark for Multimodal Understanding and Reasoning on Multiple Disciplines in Vietnamese",
         "authors": "Phat Dang, Phuoc Phan, Long Nguyen, Nghia Nguyen"
        },
        {
         "id": "69",
         "title": "ViBSCC: A Vietnamese Online Comment Corpus for Direct and Indirect Body-Shaming Detection",
         "authors": "Nga Thao Nguyen, Ngoc Khanh Tran, Nhung Thi-Hoang Tran, Phuc Dang-Quang Nguyen, Tin Huynh, Ngan Luu-Thuy Ngan"
        }
       ],
       "chair": "Ryuichiro Higashinaka",
       "chairAffiliation": "Nagoya University"
      },
      {
       "code": "4A",
       "title": "Dialectology & Regional Varieties",
       "room": "Conference Room 1",
       "papers": [
        {
         "id": "49",
         "title": "Multi-functional Demonstrative An-ne in Taiwan Southern Min",
         "authors": "Huei-Ling Lin"
        },
        {
         "id": "183",
         "title": "Feeling for Kapya na Nanam: A Multimodal Analysis of Embodied Measurement in Maguindanaon Culinary Demonstrations",
         "authors": "Arlyn Traspe, Ivie Esteban"
        },
        {
         "id": "284",
         "title": "Morphological and Semantic Analysis of Paiwan: Word Embedding Optimization Strategies in Low-Resource Corpora",
         "authors": "Yi-Kai Lin, Yi-Xiang Wang"
        }
       ],
       "chair": "Philip Rentillo",
       "chairAffiliation": "De La Salle University"
      },
      {
       "code": "4B",
       "title": "Second Language Acquisition",
       "room": "B113-2",
       "papers": [
        {
         "id": "205",
         "title": "Information Density, Memory Demand, and Optional that in Learner English: An Exploratory Comparison of L2 Complement and Object Relative Clauses",
         "authors": "Yuichi Ono, Kasumi Takahashi, Reina Mogushi, Yuka Fujii, Shota Kato"
        },
        {
         "id": "271",
         "title": "Learner Error Prediction based on Progression of L2 Vocabulary Proficiency",
         "authors": "Shogo Murakami, Seiji Sugiyama, Tomoyuki Kajiwara, Yuki Arase"
        }
       ],
       "chair": "Ryo Nagata",
       "chairAffiliation": "Konan University"
      }
     ]
    },
    {
     "kind": "break",
     "start": "16:25",
     "end": "16:40",
     "title": "Coffee Break",
     "room": "Lobby / B2 Registration Desk"
    },
    {
     "kind": "sessions",
     "start": "16:40",
     "end": "17:55",
     "title": "Parallel Sessions",
     "sessions": [
      {
       "code": "5M",
       "title": "Educational Linguistics & Technology",
       "room": "Main Auditorium",
       "papers": [
        {
         "id": "154",
         "title": "Is Foreigner-Directed Speech Perceived Differently? The Roles of Institutional Background and Foreign Language Anxiety among Korean EFL Learners",
         "authors": "Ye-Jee Jung, Sungeun Kim"
        },
        {
         "id": "188",
         "title": "Coh‑Metrix Analysis of Engineering Technical Reports: Human–AI Discourse Contrasts and Pedagogical Implications",
         "authors": "Rebecca Cyrene Lorenzana, Leah Gustilo"
        },
        {
         "id": "283",
         "title": "Positioning AI in Academic Writing: Exploring How Undergraduate Students Conceptualise and Use ChatGPT",
         "authors": "Piyumi Udeshinee"
        }
       ],
       "chair": "Yuichi Ono",
       "chairAffiliation": "University of Tsukuba"
      },
      {
       "code": "5A",
       "title": "Corpus Linguistics & Lexicography",
       "room": "Conference Room 1",
       "papers": [
        {
         "id": "167",
         "title": "Constructing and Assessing Synthetic Corpora for Linguistic Research",
         "authors": "Hiroya Takamura, Ryo Nagata, Naoki Otani, Yoshifumi Kawasaki"
        },
        {
         "id": "246",
         "title": "From corpus to dictionary: Integrating neologism detection, diachronic semantic analysis, and OntoLex-Lemon modelling for Hong Kong written Chinese",
         "authors": "Lian Chen"
        }
       ],
       "chair": "Kanako Komiya",
       "chairAffiliation": "Tokyo University of Agriculture and Technology"
      },
      {
       "code": "5B",
       "title": "Semantics & Lexical Processing",
       "room": "B113-2",
       "papers": [
        {
         "id": "238",
         "title": "Conceptualizing hotels as living entities: A comparative analysis of LIVING ORGANISM metaphors in luxury and economy hotel websites in Hong Kong",
         "authors": "Joanna Chen, Kathleen Ahrens"
        },
        {
         "id": "287",
         "title": "Do Cantonese-Adapted Language Models Better Predict Cantonese Reading? A Cross-Model Eye-Tracking Evaluation",
         "authors": "Ziqi Zhang, Emmanuele Chersoni, Mohammad Momenian"
        }
       ],
       "chair": "Simona Amenta",
       "chairAffiliation": "University of Milano-Bicocca"
      }
     ]
    }
   ]
  },
  {
   "id": 3,
   "label": "Day 3",
   "weekday": "Saturday",
   "date": "2026-12-12",
   "dateLabel": "December 12",
   "slots": [
    {
     "kind": "event",
     "start": "08:15",
     "end": "09:00",
     "title": "Registration",
     "room": ""
    },
    {
     "kind": "keynote",
     "start": "09:00",
     "end": "10:00",
     "title": "Keynote Speaker IV",
     "room": "Main Auditorium",
     "speaker": "Sanghoun Song",
     "affiliation": "Korea University, South Korea",
     "chair": "Dr. Huei-ling Lai",
     "chairAffiliation": "National Chengchi University",
     "talk": "The stochastic parrot speaks only English",
     "abstract": "Despite their remarkable performance, large language models (LLMs) face two primary criticisms. First, they function as \"stochastic parrots,\" generating plausible text through statistical prediction without genuine understanding. Second, their multilingual capabilities remain constrained by English-centric training. This talk connects these concerns through the lens of ambiguity. Because human language is inherently ambiguous, interpreting ambiguous expressions requires sensitivity to syntactic structure, semantic relations, discourse context, and language-specific conventions. Multilingual competence, furthermore, depends on accommodating how distinct languages encode meaning and guide interpretation. Using English as a baseline for comparison, this talk primarily focuses on Korean, while incorporating Japanese data for attachment ambiguity. It examines several key phenomena: attachment ambiguity, scope ambiguity, reflexive binding, and tautological expressions. Comparisons with human judgments reveal recurring mismatches between model behavior and native speaker intuition. Specifically, the evaluated models tend to favor English-like low attachment even in Korean and Japanese, in which speakers typically prefer high attachment in the examined constructions. They also struggle with the context-dependent interpretation of scope, binding, and tautology. These findings suggest that a fluent multilingual generation does not guarantee sensitivity to language-specific preferences. By linking the stochastic-parrot critique to the limitations of English-centric modeling, this talk highlights the critical need for linguistically informed evaluation and language-specific adaptation."
    },
    {
     "kind": "break",
     "start": "10:00",
     "end": "10:30",
     "title": "Coffee Break",
     "room": "Lobby / B2 Registration Desk"
    },
    {
     "kind": "sessions",
     "start": "10:30",
     "end": "12:10",
     "title": "Parallel Sessions",
     "sessions": [
      {
       "code": "",
       "title": "From Words to Worlds: Celebrating the Scholarly Legacy of Professor Chu-Ren Huang",
       "room": "Main Auditorium",
       "papers": [],
       "note": "A special session in honour of Professor Chu-Ren Huang, with research talks by former postdocs and academic partners, and tributes from students, colleagues and friends.",
       "link": {
        "url": "http://140.112.80.83:4012/",
        "label": "workshop website"
       }
      },
      {
       "code": "6A",
       "title": "LLM Reasoning & Evaluation",
       "room": "Conference Room 1",
       "papers": [
        {
         "id": "73",
         "title": "Trusted Less, Chosen More: A Trust - Preference Inversion in Human vs. LLM Mental-Health Support",
         "authors": "Jinal Purohit, Barnali Chetia, Gitraj Suhas Chaudhari"
        },
        {
         "id": "81",
         "title": "CARAM: Cost-Adaptive Risk-Aware Monitoring for Ordinal Clinical Reasoning",
         "authors": "Wei Qin"
        },
        {
         "id": "169",
         "title": "NFIB: A Benchmark for Evaluating the Ability of LLMs to Interpret Negation Focus",
         "authors": "Kentaro Kojima, Yoshihide Kato, Shigeki Matsubara"
        },
        {
         "id": "247",
         "title": "Do LLM Personality Scores Survive the Choice of Inventory? A 50-Variant Audit",
         "authors": "Jan Argasiński, Karol Przystalski"
        }
       ],
       "chair": "Wei-Ling Chen",
       "chairAffiliation": "National Taiwan University"
      },
      {
       "code": "6B",
       "title": "Vision-Language & Multimodal Models",
       "room": "B113-2",
       "papers": [
        {
         "id": "110",
         "title": "Vision-Text Joint Fine-Tuning for Thai Language Proficiency Improvement in Omni Vision-Language Models",
         "authors": "Atikan Payungthong, Takdanai Kreangphet, Paksaran Kongkaew, Jarukit Suchat, Akkarit Sangpetch"
        },
        {
         "id": "134",
         "title": "Naming Is Not Locating: A Cue-Ablation Case Study of Metalinguistic Judgments about Taiwan Sign Language in Two Vision–Language Models",
         "authors": "Kai-Yang Peng, Pin-Er Chen, Shu-Kai Hsieh"
        },
        {
         "id": "144",
         "title": "Emotion Recognition in Signers",
         "authors": "Kotrao Funakoshi, Zhu Yaoxiong"
        },
        {
         "id": "165",
         "title": "ZuVQA: A Multilingual Benchmark for UML Diagram Understanding in Vision Language Models",
         "authors": "Haruka Tsuchida, Sakura Nemoto, Yuka Miyata, Kimio Kuramitsu"
        }
       ],
       "chair": "Takahiro Komamizu",
       "chairAffiliation": "Nagoya University"
      }
     ]
    },
    {
     "kind": "break",
     "start": "12:10",
     "end": "13:00",
     "title": "Lunch Break & Poster Setup",
     "room": ""
    },
    {
     "kind": "posters",
     "start": "13:00",
     "end": "13:50",
     "title": "Poster Session 3",
     "theme": "Dialogue Systems, Sentiment & Machine Learning",
     "room": "Main Corridor (大走廊)",
     "posters": [
      {
       "board": "P3-01",
       "id": "41",
       "title": "ViAmpleHate: Target- and Attack-Aware Modeling for Vietnamese Hate Speech Detection",
       "authors": "Trung Nguyen-Duc Tran, Tuan Ha-Minh Nguyen, Long Gia-Cat Nguyen, Tung Phan-Thanh Tran, Tung Van Mo, Tin Huynh"
      },
      {
       "board": "P3-02",
       "id": "70",
       "title": "Hairline Cracks in Simple Problems: Benchmarking the Robustness of LLMs on Set Membership",
       "authors": "Lea Hergert, Gábor Berend, Mario Szegedy, György Turan, Márk Jelasity"
      },
      {
       "board": "P3-03",
       "id": "88",
       "title": "Evaluating the Robustness of Byte-Encoded Language Models Against Adversarial Text",
       "authors": "Ibuki Kai, Chooi Ling Goh"
      },
      {
       "board": "P3-04",
       "id": "124",
       "title": "NeCo: Neighborhood-Consistent Vocabulary Extraction for Cross-Model Hard Prompt Transfer",
       "authors": "Yu Kishimoto, Takao Obi, Satoshi Kosugi, Kotaro Funakoshi, Manabu Okumura"
      },
      {
       "board": "P3-05",
       "id": "139",
       "title": "Adapting LLM-Based Cognitive Behavioral Therapy Counseling to Japanese Clients",
       "authors": "Shoichi Takao, Akihiro Tamura, Kohei Kambara, Tsuneo Kato"
      },
      {
       "board": "P3-06",
       "id": "147",
       "title": "A Dual-Head Time-Series Generation Model for Simultaneous Language and Action Production",
       "authors": "Haruya Kawakami, Boxuan Lyu, Kotaro Funakoshi, Manabu Okumura"
      },
      {
       "board": "P3-07",
       "id": "148",
       "title": "AWARE-HATE: Definition- and Annotator-Aware Fusion for Word-Level Hate Speech Detection",
       "authors": "Yuyan Long, Qizheng Qian, Meng Yang, Keze Wang"
      },
      {
       "board": "P3-08",
       "id": "150",
       "title": "What Makes Chinese Near-Synonyms Distinct? Evidence from Masked and Large Language Models",
       "authors": "Hairuo Li, Hongzhi Xu"
      },
      {
       "board": "P3-09",
       "id": "155",
       "title": "GAP in Role-Playing: Challenges in Generating the Unexpected But Charming Side of Characters from Expert-Written Game Scenario",
       "authors": "Shinji Iwata, Shiki Sato, Koya Ihara"
      },
      {
       "board": "P3-10",
       "id": "170",
       "title": "Study on Evaluation Metrics for Assessing Emotional Transmission on SNS",
       "authors": "Kanami Otomitsu"
      },
      {
       "board": "P3-11",
       "id": "192",
       "title": "Inside the Scorer: Mechanistic Evidence on Rubric Control in LLM-Based Automated Essay Scoring from 25 Base Models",
       "authors": "Chungche Huang, Po-Ya Angela Wang, Shu-Kai Hsieh"
      },
      {
       "board": "P3-12",
       "id": "193",
       "title": "Structure-Preserving Document-Level Data Augmentation via Discourse Parsing",
       "authors": "Ruilin Shang, Shilong Hou, Zi Long, Xianghua Fu"
      },
      {
       "board": "P3-13",
       "id": "194",
       "title": "WST-KGC: Reframing Knowledge Graph Completion as World-State Transition",
       "authors": "Phuc Nguyen Gia, Trang Nguyen Thi Ngoc, Long Nguyen Hong Buu, Dien Dinh"
      },
      {
       "board": "P3-14",
       "id": "225",
       "title": "An Empirical Study on Abstractive Dialogue Format Summary for Dialogue Handover under High-Load Conditions in Parallel Conversations",
       "authors": "Sanae Yamashita, Shota Mochizuki, Kenya Hoshimure, Jun Baba, Tomonori Kubota, Kohei Ogawa, Ryuichiro Higashinaka"
      },
      {
       "board": "P3-15",
       "id": "235",
       "title": "Constraining Generation Rather Than Optimizing It: Template-Guided Strategy Selection for Persona-Consistent Depressive Patient Simulation",
       "authors": "Yuyi Chang, Haoche Chiu"
      },
      {
       "board": "P3-16",
       "id": "240",
       "title": "Enhancing Sentiment Analysis of Code-Mixed Hinglish Text Using Deep Learning",
       "authors": "Saquib Warsi, Kamanksha Dubey, Gulam Mazid, Jamal uddin"
      },
      {
       "board": "P3-17",
       "id": "245",
       "title": "When Words Arrive Fast and EEG Responses Overlap: Predictive Validation of the N400 Word-Position Effect with Regularized Time-Expanded Deconvolution",
       "authors": "Szu-Chi Lin, Yi-Wen Huang, Chia-Lin Lee"
      },
      {
       "board": "P3-18",
       "id": "261",
       "title": "MEDFACTINDIA: A Benchmark for Grading Health Misinformation Severity from Indian Fact-Checking Sources",
       "authors": "Meclin A Francis, Ayswarya R Kurup, Premjith B"
      },
      {
       "board": "P3-19",
       "id": "267",
       "title": "Supporting Counselor Takeover in Text-Based Counseling with Hybrid Dialogue Summaries",
       "authors": "Shuya Uchiyama, Michimasa Inaba"
      }
     ]
    },
    {
     "kind": "workshop",
     "start": "13:30",
     "end": "15:15",
     "title": "JWLLP 36 Workshop",
     "room": "Main Auditorium",
     "parallel": true,
     "parts": [
      {
       "start": "13:30",
       "end": "13:35",
       "title": "Workshop introduction"
      },
      {
       "start": "13:35",
       "end": "14:30",
       "title": "Keynote: Prof. Marco Marelli (University of Milan-Bicocca, Italy)",
       "subtitle": "“The world in words: training computational models on linguistic data, and what it tells us about grounded cognition”",
       "kid": "WK1",
       "speaker": "Prof. Marco Marelli",
       "affiliation": "University of Milan-Bicocca, Italy",
       "talk": "The world in words: training computational models on linguistic data, and what it tells us about grounded cognition",
       "abstract": "The relation between language, as a symbolic, abstract system realized within a speaker, and the external world, as a source of situated, embodied experience, has been a long matter of debate. Recent empirical work suggests that the inter-relation between the two might be deeper than previously thought, with language acting as a compressed version of the experienced world, and by this fulfilling the purpose of efficient communication. In support of this view, I will discuss a series of case studies employing language-trained computational models.\n\nFirst, I will show how a model trained on simple lexical co-occurrences can reproduce perceptual distributions to the point of predicting visual processing in non-human primates, i.e. agents that are devoid of language. Indeed, activations in the ventral visual stream of macaques watching images are aligned with computational predictions about those images’ labels. Second, I will describe how language can induce visual information even for elements that by definition are not associated with perceptual experience, namely abstract words. This can be demonstrated by simple language-to-vision mapping models, whose predicted images align with human visual preferences about abstract concepts. Third, I will show how, differently from their more dated counterparts, frontier large language models largely align with human sensorimotor intuitions. Such an alignment is observed even for systems that are not provided multimodal information during training.\n\nIn conclusion, statistical processing of linguistic data can reproduce perceptual intuitions and processing at a level that challenges traditional characterizations of language as an abstract, disembodied system of symbols. Language and grounded experience emerge as deeply intertwined, establishing the former as a main vehicle of experience-by-proxy and speaking for an integrated view of cognition."
      },
      {
       "start": "14:30",
       "end": "15:15",
       "title": "Oral presentations (12 min talk + 3 min Q&A each)",
       "papers": [
        {
         "id": "O1",
         "title": "From Human Narratives to Psychosocial Risk: A Psychologically Grounded Evaluation of Large Language Models",
         "authors": "Danyang Li"
        },
        {
         "id": "O2",
         "title": "How Language Models Judge Metaphor in Korean Restaurant Reviews",
         "authors": "Yunseong Choi, Seulkee Park, Jong-Bok Kim, Charmgil Hong"
        },
        {
         "id": "O3",
         "title": "Mind the Lexical Gap: From Character n-grams to Meaning Inference for Unknown Words in a Quiz Show",
         "authors": "Simona Amenta, Marco A. Petilli, Luca Borgonovo, Marco Marelli"
        }
       ]
      }
     ]
    },
    {
     "kind": "sessions",
     "start": "14:00",
     "end": "15:15",
     "title": "Parallel Sessions",
     "sessions": [
      {
       "code": "7A",
       "title": "Machine Translation",
       "room": "Conference Room 1",
       "papers": [
        {
         "id": "117",
         "title": "Japanese–Chinese Four-Character Idiom Translation via Language-Agnostic BERT Sentence Embedding (LaBSE) Retrieval and Projection-Head Re-ranking",
         "authors": "Dongxi Wang, Takehiro Teraoka"
        },
        {
         "id": "123",
         "title": "English-to-Japanese Lyric Translation with Syllable Formation",
         "authors": "Kotaro Ikeda, Chihaya Matsuhira, Hirotaka Kato, Marc Kastner, Takatsugu Hirayama, Takahiro Komamizu, Ichiro Ide"
        },
        {
         "id": "260",
         "title": "Evaluating Effects of LLMs in English Subtitling of Japanese Lectures",
         "authors": "Nobuyori Nishimura, Naoki Muto, Futo Kajita, Kazufumi Uchida, Daichi Yamamoto, Takehito Utsuro, Chee Siang Leow, Ryota Nishimura, Hiromitsu Nishizaki"
        }
       ],
       "chair": "Chooi Ling Goh",
       "chairAffiliation": "The University of Kitakyushu"
      },
      {
       "code": "7B",
       "title": "LLM Safety & Alignment",
       "room": "B113-2",
       "papers": [
        {
         "id": "64",
         "title": "Are There Circular Dependencies in Language Model Constitutions?",
         "authors": "Robin Young, Felix Winston"
        },
        {
         "id": "133",
         "title": "Human Disagreement, Language Model Consensus: Cultural Annotation in German and Luxembourgish Social Media",
         "authors": "Simon Münker, Alistair Plum, Achim Rettinger"
        },
        {
         "id": "223",
         "title": "Structured and Natural Language Data in Continued Pre-Training: Towards Understanding Knowledge Representation and Accessibility in Language Models",
         "authors": "Hia Yamaguchi, Sousuke Hatta, Rikuto Sasaki, Kazuhiro Takeuchi"
        }
       ],
       "chair": "Leah Gustilo",
       "chairAffiliation": "De La Salle University"
      }
     ]
    },
    {
     "kind": "break",
     "start": "15:15",
     "end": "15:30",
     "title": "Coffee Break",
     "room": "Lobby / B2 Registration Desk"
    },
    {
     "kind": "sessions",
     "start": "15:30",
     "end": "16:45",
     "title": "Parallel Sessions",
     "sessions": [
      {
       "code": "8M",
       "title": "Misinformation & AI Content Detection",
       "room": "Main Auditorium",
       "papers": [
        {
         "id": "52",
         "title": "Fake News Detection in the Indic Context Using Retrieval-Augmented Generation and Contrastive Learning Frameworks",
         "authors": "Parth Bramhecha, Smit Deshmukh, Sairaj Bodhale, Adwait Borate, Punam Shinde, Raviraj Joshi"
        },
        {
         "id": "203",
         "title": "Why Prompted LLMs Fail at Legal Deception Detection: Hidden Representations Encode What Generation Misses",
         "authors": "theekshana Samaradiwakara, Nisansa de Silva, George C. Lobb"
        }
       ],
       "chair": "Mao-Chang Ku",
       "chairAffiliation": "National Taiwan University"
      },
      {
       "code": "8A",
       "title": "Sentiment Analysis & Social Media",
       "room": "Conference Room 1",
       "papers": [
        {
         "id": "143",
         "title": "Written Posts vs. Reels: Creator-Independent Neural Modeling of Register Variation in Philippine Environmental Social Media",
         "authors": "Jared Jan Abayan, Philip Rentillo, Neil Oliver Velasco, Edwin Sybingco, Argel Bandala"
        },
        {
         "id": "264",
         "title": "HiDScope: A Hierarchical Dependency Scope Framework for Multimodal Aspect-Based Sentiment Analysis",
         "authors": "Shaoxiong Wu, Qizheng Qian, Meng Yang, Keze Wang"
        },
        {
         "id": "269",
         "title": "CAST: Contrastive Alignment of Series and Text for Commodity Price Forecasting",
         "authors": "Seonghyun Lee, Heewon Jung, Doohee Chung, Charmgil Hong"
        }
       ],
       "chair": "Jinghang Gu",
       "chairAffiliation": "The Hong Kong Polytechnic University"
      },
      {
       "code": "8B",
       "title": "Information Retrieval & Applied NLP",
       "room": "B113-2",
       "papers": [
        {
         "id": "255",
         "title": "Optimizing Task Instructions with Soft Prompts for Prompt-Based Text Embedding Models",
         "authors": "Kanade Nonomura, Satoru Katsumata, Jiro Nishitoba, Tomoyuki Kajiwara"
        },
        {
         "id": "293",
         "title": "LexTopo: A Factorial Audit of Lexical Leakage in Multi-Hop Knowledge Graph Retrieval-Augmented Generation",
         "authors": "Duy Nguyen, Hai Duong, Bac Le"
        }
       ],
       "chair": "Da-Chen Lian",
       "chairAffiliation": "National Taiwan University"
      }
     ]
    },
    {
     "kind": "workshop",
     "start": "15:30",
     "end": "16:25",
     "title": "JWLLP 36 Workshop: Poster Session",
     "room": "Main Corridor (大走廊)",
     "parallel": true,
     "parts": [
      {
       "start": "15:30",
       "end": "16:20",
       "title": "Poster session (12 posters)",
       "posters": [
        {
         "board": "W-01",
         "id": "W-01",
         "title": "Linguistic Performativity of Gay Male Speakers: A Comparative Study with Male and Female Corpora",
         "authors": "Kiwon Song and Seongmin Mun"
        },
        {
         "board": "W-02",
         "id": "W-02",
         "title": "Mandarin Food-Related Metaphorical Buzzwords on Social Media: Data Construction and LLM Comprehension",
         "authors": "Linshan Zhao and Miaomiao Lu"
        },
        {
         "board": "W-03",
         "id": "W-03",
         "title": "Human vs. AI in Metaphor Identification: A Multi-Level Evaluation in Traditional Chinese Policy Discourse",
         "authors": "Binghuan Wu, Winnie Huiheng Zeng and Emmanuele Chersoni"
        },
        {
         "board": "W-04",
         "id": "W-04",
         "title": "Cross-Linguistic Simulation of Reading: Investigating the Impact of Instructional Regimes on English and Chinese Reading Pathways and Radical Consistency",
         "authors": "Ching-En Kuo and Ya-Ning Chang"
        },
        {
         "board": "W-05",
         "id": "W-05",
         "title": "When Idioms Are Read Incremental: The Role of Surprisal, Entropy, and Frequency in Mandarin Multi-word Expression Processing",
         "authors": "Lani Qiu, Jonah Lack, Zhihong Chen, Gabor Parti and Yu-yin Hsu"
        },
        {
         "board": "W-06",
         "id": "W-06",
         "title": "When Source Is Implicit: Caption Provenance and Text Reliance in Vision-Language Models",
         "authors": "Soyeon Park and Charmgil Hong"
        },
        {
         "board": "W-07",
         "id": "W-07",
         "title": "Approximating Human Semantic Ratings with Large Language Models: Prompted Judgments versus Embedding-Based Prediction",
         "authors": "Qingyi Song, Shaonan Wang and Yu-yin Hsu"
        },
        {
         "board": "W-08",
         "id": "W-08",
         "title": "A New Model of Communicative Competence for the AI Age: Recursive Human–AI Coupling in a Problem Space",
         "authors": "Nigel Daly"
        },
        {
         "board": "W-09",
         "id": "W-09",
         "title": "Exploring the Relationship Between Surprisal and Traditional Complexity Measures in L2 English Writing",
         "authors": "Jiaqi Chen and Christophe Coupé"
        },
        {
         "board": "W-10",
         "id": "W-10",
         "title": "(Can't) Trust the Process: A Quantitative Analysis of LLM Metalinguistic Reasoning",
         "authors": "Justin Mackie"
        },
        {
         "board": "W-11",
         "id": "W-11",
         "title": "Do Linguistic Responses to News Align with Numerical Forecasts in Large Language Models?",
         "authors": "Seonghyun Lee, Heewon Jung, Doohee Chung, Charmgil Hong"
        },
        {
         "board": "W-12",
         "id": "W-12",
         "title": "Same Story, Different Neural Dynamics: Cross-Media Correspondence and Audience Synchrony",
         "authors": "Kexin Huang, Yutong Ye, Chanyuan Gu, Ping Li, Hualou Liang"
        }
       ]
      },
      {
       "start": "16:20",
       "end": "16:25",
       "title": "Workshop conclusion"
      }
     ]
    },
    {
     "kind": "ceremony",
     "start": "16:50",
     "end": "17:20",
     "title": "PACLIC 40 Closing Ceremony",
     "room": "Main Auditorium"
    }
   ]
  }
 ]
};
