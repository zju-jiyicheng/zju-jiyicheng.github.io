window.SITE_DATA = {
  profile: {
    name: "Yicheng Ji",
    nativeName: "季奕丞",
    headline: "PhD Student\nZhejiang University",
    avatar: "assets/homepage/me.jpg",
    intro: [
      {
        html: "Hi!👋 I am <strong>Yicheng Ji (季奕丞)</strong>, a <strong>PhD student</strong> at the Institute of Artificial Intelligence, College of Computer Science and Technology, <strong>Zhejiang University</strong>, advised by Prof. <a href=\"https://scholar.google.com/citations?user=fZoYJz8AAAAJ&hl=en&authuser=2\" target=\"_blank\" rel=\"noreferrer\">Huan Li</a>. I also work closely with <a href=\"https://scholar.google.com/citations?user=JSvMHnEAAAAJ&hl=en&authuser=2\" target=\"_blank\" rel=\"noreferrer\">Jun Zhang</a>. Previously, I received my B.S. degree from the <strong>Turing Class</strong> (an elite AI program) at Chu Kochen Honors College, Zhejiang University (浙江大学竺可桢学院图灵班). My research focuses on <strong>vision-language models</strong> and <strong>code-to-video generation</strong>. I study how models can understand and generate long video streams in real time."
      }
    ],
    interests: [
      "Vision-Language Models",
      "Streaming Video Understanding",
      "Code-to-Video Generation",
      "Real-Time Video Generation"
    ],
    status:
      "I’m currently interning with the HappyWan team at Alibaba Token Foundry, working on real-time video interactions.",
    lastUpdated: "Last Updated: 2026-12-18",
    contacts: [
      {
        label: "Email",
        text: "jiyicheng.cs@zju.edu.cn",
        href: "mailto:jiyicheng.cs@zju.edu.cn"
      },
      {
        label: "Github",
        text: "github.com/zju-jiyicheng",
        href: "https://github.com/zju-jiyicheng"
      },
      {
        label: "Google Scholar",
        text: "Scholar Profile",
        href: "https://scholar.google.com/citations?hl=en&authuser=2&user=mbbcLoMAAAAJ"
      },
      {
        label: "LinkedIn",
        text: "LinkedIn Profile",
        href: "https://www.linkedin.com/in/%E5%A5%95%E4%B8%9E-%E5%AD%A3-748580415/"
      },
      {
        label: "Xiaohongshu",
        text: "Xiaohongshu Profile",
        href: "https://www.xiaohongshu.com/user/profile/6105319a000000002002c17b"
      }
    ]
  },
  overview: {
    title: "A Line of Work on Speculative Decoding for Video LLMs",
    image: "assets/vlm_spec.png"
  },
  experience: [
    {
      group: "Education",
      items: [
        {
          role: "B.S. · Zhejiang University",
          time: "Sep 2021 - Jun 2025",
          detail: "Turing Class, Chu Kochen Honors College (竺可桢学院图灵班)"
        },
        {
          role: "PhD · Zhejiang University",
          time: "Jun 2025 - Now"
        }
      ]
    },
    {
      group: "Internships",
      items: [
        {
          role: "Intern · Alibaba Token Foundry · HappyWan",
          time: "Aug 2026 – Present",
          detail: "I work on real-time video interactions and code-to-video generation."
        },
        {
          role: "Research Intern · Video Rebirth · Game World Model Team",
          time: "Aug 2025 – Apr 2026",
          detail: "I worked on real-time game world models and efficient streaming video generation."
        }
      ]
    }
  ],
  moreAbout: {
    intro: "Some snapshots beyond research.",
    images: [
      { src: "assets/homepage/1.jpg", alt: "More About Me photo 1" },
      { src: "assets/homepage/2.jpg", alt: "More About Me photo 2" },
      { src: "assets/homepage/3.jpg", alt: "More About Me photo 3" },
      { src: "assets/homepage/4.jpg", alt: "More About Me photo 4" },
      { src: "assets/homepage/5.jpg", alt: "More About Me photo 5" },
      { src: "assets/homepage/6.jpg", alt: "More About Me photo 6" },
      { src: "assets/homepage/7.jpg", alt: "More About Me photo 7" }
    ]
  },
  projects: [
    {
      title: "Happy Oyster 1.5",
      authors: "Contributor · Alibaba Token Foundry",
      image: "assets/happy-oyster.png",
      links: [{ label: "Project", href: "https://www.happyoyster.com/" }]
    },
    {
      title: "Olympus",
      authors: "Core Contributor · Video Rebirth",
      image: "assets/olympus.png",
      links: [{ label: "Project Demo", href: "https://www.m.aitntnews.com/newDetail.html?newId=27720" }]
    }
  ],
  publications: [
    {
      venue: "ICLR",
      year: "2027",
      title: "Forcing-KV: Hybrid KV Cache Compression for Efficient Autoregressive Video Diffusion",
      authors:
        "<u>Yicheng Ji</u>, Zhizhou Zhong, Jun Zhang, Qin Yang, Xitai Jin, Ying Qin, Wenhan Luo, Shuiyang Mao, Wei Liu, and Huan Li",
      image: "assets/forcingkv.png",
      links: [
        { label: "OpenReview", href: "https://openreview.net/forum?id=10fWGFFHX7" },
        { label: "arXiv", href: "https://arxiv.org/abs/2605.09681" }
      ]
    },
    {
      venue: "ACL Main",
      year: "2026",
      title: "See the Forest for the Trees: Loosely Speculative Decoding via Visual-Semantic Guidance for Efficient Inference of Video LLMs",
      authors:
        "<u>Yicheng Ji*</u>, Jun Zhang*, Jinpeng Chen, Cong Wang, Lidan Shou, Gang Chen, and Huan Li",
      image: "assets/lvspec.png",
      links: [
        { label: "arXiv", href: "https://arxiv.org/abs/2604.05650" }
      ]
    },
    {
      venue: "EMNLP Main",
      year: "2025",
      title: "SpecVLM: Enhancing Speculative Decoding of Video LLMs via Verifier-Guided Token Pruning",
      authors:
        "<u>Yicheng Ji*</u>, Jun Zhang*, Heming Xia, Jinpeng Chen, Lidan Shou, Gang Chen, and Huan Li",
      image: "assets/specvlm.png",
      links: [
        { label: "Paper", href: "https://aclanthology.org/2025.emnlp-main.366/" }
      ]
    },
    {
      venue: "ACL Findings",
      year: "2026",
      title: "Efficient Inference for Large Vision-Language Models: Bottlenecks, Techniques, and Prospects",
      authors:
        "Jun Zhang*, <u>Yicheng Ji*</u>, Feiyang Ren*, Yihang Li*, Bowen Zeng*, Zonghao Chen*, Ke Chen, Lidan Shou, Gang Chen, and Huan Li",
      image: "assets/efficient_inference.png",
      links: [
        { label: "arXiv", href: "https://arxiv.org/abs/2604.05546" }
      ]
    },
    {
      venue: "CVPR",
      year: "2026",
      title: "ParallelVLM: Lossless Video-LLM Acceleration with Visual Alignment Aware Parallel Speculative Decoding",
      authors:
        "Quan Kong, Yuhao Shen, <u>Yicheng Ji</u>, Huan Li, and Cong Wang",
      image: "assets/parallelvlm.png",
      links: [
        { label: "arXiv", href: "https://arxiv.org/abs/2603.19610" }
      ]
    },
    {
      venue: "Under Review",
      title: "Video-PiD: One-Step High Resolution Streaming Pixel Diffusion Renderer for Video World Models",
      authors: "Xijun Wang, Yizhen Zhang, Zanwei Zhou, Yuchi Xu, Liangyu Yuan, <u>Yicheng Ji</u>, et al.",
      image: "assets/video-pid.png",
      links: [{ label: "Paper", href: "https://arxiv.org/abs/2612.01206" }]
    },
    {
      venue: "Under Review",
      title: "Causal Self Forcing: Causal Teachers Beat Bidirectional Teachers in Interactive Video Model Distillation",
      authors: "Jingyang Ou, Ziheng Chen, Hongzhou Zhu, Liangyu Yuan, <u>Yicheng Ji</u>, et al.",
      image: "assets/causal-self-forcing.png",
      links: [
        { label: "Paper", href: "https://arxiv.org/abs/2611.38678" },
        { label: "Code", href: "https://github.com/ML-GSAI/Causal-Self-Forcing" }
      ]
    },
    {
      venue: "Under Review",
      title: "Think Locally, Refine Globally for Memory-Efficient 3D Reconstruction",
      authors: "Jingke Zhou, Chenhang Ma, Zhizhou Zhong, Mingkai Liu, Zhuang Zhou, <u>Yicheng Ji</u>, et al.",
      image: "assets/think-locally.png",
      links: [{ label: "Paper", href: "https://arxiv.org/abs/2609.21437" }]
    },
    {
      venue: "arXiv",
      year: "2025",
      title: "AnyTalker: Scaling Multi-Person Talking Video Generation with Interactivity Refinement",
      authors:
        "Zhizhou Zhong, <u>Yicheng Ji</u>, Zhe Kong, Yiying Liu, Jiarui Wang, Jiasun Feng, Lupeng Liu, Xiangyi Wang, Yanjia Li, Yuqing She, Ying Qin, Huan Li, Shuiyang Mao, Wei Liu, and Wenhan Luo",
      image: "assets/anytalker.png",
      links: [
        { label: "arXiv", href: "https://arxiv.org/abs/2511.23475" }
      ]
    },
    {
      venue: "arXiv",
      year: "2026",
      title: "Token Economics for LLM Agents: A Dual-View Study from Computing and Economics",
      authors:
        "Yuxi Chen*, Junming Chen*, Chenyu He*, Yiwei Li*, <u>Yicheng Ji*</u>, Yifan Wu*, Dingyu Yang, Lansong Diao, Lidan Shou, Hongliang Zhang, Huan Li, and Gang Chen",
      image: "assets/token_economic.png",
      links: [
        { label: "arXiv", href: "https://arxiv.org/html/2605.09104v1" }
      ]
    }
  ]
};
