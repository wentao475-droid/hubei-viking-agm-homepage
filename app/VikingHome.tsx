import { homeContent } from "./cms-content";
import type { SiteLocale } from "./locales";
import { VikingHomeClient } from "./VikingHomeClient";

const baseCopy = {
  en: {
    nav: {
      company: "Company",
      products: "Products",
      applications: "Applications",
      quality: "Quality",
      contact: "Contact"
    },
    language: "中文",
    hero: {
      badge: "Hubei Viking Technology Co., Ltd.",
      title: [
        "Professional AGM Glass Fiber",
        "Separator Manufacturer"
      ],
      subtitle:
        "Focused manufacturing and stable supply of AGM glass fiber separators for lead-acid battery producers.",
      quote: "Request a Quote",
      products: "View Products",
      proof: ["AGM glass fiber separator", "Process-controlled production", "Export-ready supply"],
      image: {
        src: "/images/agm-hero-production-1600.webp",
        alt: "AGM separator production line",
        width: 1600,
        height: 1000
      }
    },
    video: {
      eyebrow: "Factory Overview",
      title: "Watch the 1-minute Viking AGM factory overview",
      text:
        "A quick look at AGM separator production, roll handling, quality control and packing scenes for buyer review.",
      duration: "1 min factory video",
      play: "Play video",
      close: "Close video",
      aria: "Play Viking AGM factory overview video"
    },
    stats: [
      { value: "AGM", label: "Glass fiber separator manufacturing" },
      { value: "OEM", label: "Custom roll and sheet discussion" },
      { value: "QC", label: "Inspection and process follow-up" }
    ],
    company: {
      eyebrow: "Company at a Glance",
      title: "A technology-driven AGM separator manufacturer in Hubei",
      text: [
        "Hubei Viking Technology Co., Ltd. was established in December 2015 with registered capital of RMB 30 million. The company is located in Ezhou Economic and Technological Development Zone, Hubei Province, covering about 65 mu, and focuses on the research, production and sales of ultra-fine glass fiber separators.",
        "The company mainly produces AGM separator products, with an annual capacity of about 4,000 tons. It operates multiple advanced AGM separator production lines in China and is equipped with process control, inspection and quality management systems.",
        "Viking Technology has passed ISO9001:2015 quality management system certification. Products can be customized according to customer requirements and are widely used in lead-acid battery applications."
      ],
      imageLabel: "Hubei Viking Technology office and manufacturing base",
      image: {
        src: "/images/viking-company-building-900.webp",
        alt: "Hubei Viking Technology office and manufacturing base",
        width: 900,
        height: 675
      },
      cards: [
        ["Established in 2015", "Registered capital of RMB 30 million and a long-term focus on AGM separator manufacturing."],
        ["65 mu production site", "Located in Ezhou Economic and Technological Development Zone, Hubei Province."],
        ["About 4,000 tons annual capacity", "Multiple AGM separator production lines support stable batch supply."],
        ["ISO9001:2015 certified", "Quality management system certification supports customer supplier review."],
        ["Custom production", "Separator products can be produced according to customer specifications and application needs."]
      ]
    },
    values: {
      eyebrow: "Product Value",
      title: "Engineered for consistent battery performance",
      text:
        "Our AGM separators are developed for stable absorption, reliable compression behavior and repeatable performance, supported by process control from raw material review to finished-product release.",
      items: [
        ["High Absorption", "Fast electrolyte uptake with uniform retention across the separator web."],
        ["Low Electrical Resistance", "Designed to support efficient current flow and battery performance."],
        ["Stable Thickness", "Controlled caliper consistency for reliable plate assembly and compression."],
        ["Strong Tensile Strength", "Robust handling performance for converting, cutting and assembly lines."],
        ["Consistent Quality", "Lot-to-lot control for customers requiring dependable mass production supply."]
      ],
      images: [
        ["Finished separator roll", "AGM separator rolls prepared for battery production and converting lines.", "/images/viking-finished-separator-roll-900.webp"],
        ["Separator sheets", "Precision-cut separator sheets for specification review and sample discussion.", "/images/viking-separator-sheets-900.webp"]
      ]
    },
    applications: {
      eyebrow: "Applications",
      title: "Supplying separator material for major lead-acid battery segments",
      items: [
        "VRLA Batteries",
        "UPS Batteries",
        "Motorcycle Batteries",
        "Automotive Batteries",
        "Energy Storage Systems"
      ]
    },
    factory: {
      eyebrow: "Manufacturing Capability",
      title: "Production evidence buyers can inspect",
      text:
        "Workshop equipment, line-side monitoring and roll handling capabilities give overseas customers a clear view of how separator material is produced, checked and prepared for shipment.",
      items: [
        ["Roll-to-roll production", "Manufacturing scenes support discussions around continuous separator supply."],
        ["Line-side monitoring", "Equipment and production readings make process follow-up more concrete."],
        ["Packaging and shipment", "Finished rolls can be discussed by size, packing method and export schedule."],
        ["Custom specifications", "Thickness, width, roll format and application-oriented requirements can be reviewed."]
      ],
      image: {
        src: "/images/agm-factory-capability-1200.webp",
        alt: "AGM separator manufacturing floor",
        width: 1200,
        height: 900
      }
    },
    process: {
      eyebrow: "Manufacturing Process",
      title: "From raw material selection to customer follow-up",
      text:
        "The manufacturing workflow connects raw material selection, pulp preparation, forming, inspection, quality analysis and customer follow-up in one controlled process.",
      steps: [
        "Raw material selection",
        "Incoming inspection",
        "Fiber and water treatment",
        "Pulp preparation",
        "Forming, drying and compounding",
        "Slitting and fixing",
        "Quality analysis",
        "Product release",
        "Customer follow-up"
      ],
      image: {
        src: "/images/manufacturing-process-1400.webp",
        alt: "AGM separator manufacturing process flowchart",
        width: 1400,
        height: 1000
      }
    },
    quality: {
      eyebrow: "Quality Control",
      title: "Certificate, inspection and release workflow",
      text:
        "Quality assurance is presented as a closed loop: documented qualifications, process inspection, finished-product analysis, release control and customer feedback.",
      items: [
        "Certificate materials available for review",
        "Incoming and in-process checks",
        "Finished-product quality analysis",
        "Release and customer follow-up"
      ],
      image: {
        src: "/images/agm-quality-control-1200.webp",
        alt: "AGM separator quality control testing",
        width: 1200,
        height: 900
      }
    },
    certifications: {
      eyebrow: "Certifications & Compliance",
      title: "Qualification materials for buyer due diligence",
      text:
        "Business license and certification materials are available for buyer review. Detailed certificate names, numbers and validity dates can be confirmed with the original documents on request.",
      items: [
        "Business license material",
        "Management-system certification material",
        "Product or enterprise recognition material",
        "Detailed documents available on request"
      ],
      note: "Original documents can be provided for certificate detail confirmation during supplier review."
    },
    why: {
      eyebrow: "Why Choose Us",
      title: "A practical manufacturing partner for overseas battery companies",
      items: [
        ["Experienced manufacturer", "Focused on AGM separator materials for lead-acid battery applications."],
        ["Stable lead time", "Production and packing schedules aligned with repeat export orders."],
        ["OEM / custom support", "Specification discussion for battery type, process needs and roll formats."],
        ["Export-ready communication", "Clear technical and commercial responses for international buyers."]
      ]
    },
    form: {
        eyebrow: "Inquiry",
        title: "Leave Your Contact",
        text:
          "Leave your contact information first. Our team will follow up for thickness, width, quantity and application details.",
        hints: [
          "Email, WhatsApp or phone is enough to start",
          "Our team will help confirm the right specification",
          "Thickness, width and quantity can be discussed later"
        ],
        fields: {
        name: "Name",
        contact: "Email / WhatsApp / Phone",
        company: "Company",
        interestedProduct: "Interested Product",
        message: "Message"
      },
      placeholders: {
        name: "Your full name",
        contact: "Email, WhatsApp or phone number",
        company: "Company name",
        interestedProduct: "AGM separator rolls, sheets, or not sure yet",
        message: "Optional: battery application, quantity, sample needs or technical questions"
      },
      submit: "Send Contact",
      submitting: "Sending...",
      success:
        "Thank you. We will contact you soon to confirm your AGM separator requirements.",
      required: "Please leave your name and contact information before submitting.",
      emailFallback:
        "Your email client has been opened with the contact details. Please send the email to complete your inquiry.",
      failure:
        "Sorry, the inquiry could not be sent right now. Please try again later."
    },
    faq: {
      eyebrow: "FAQ",
      title: "Common questions before requesting AGM separator support",
      items: [
        [
          "Can you customize AGM separator thickness or width?",
          "Yes. Thickness, width, roll format and sheet size can be discussed according to the customer battery design and production process."
        ],
        [
          "Do you provide samples before bulk orders?",
          "Sample discussion is available after confirming the product form, target application and basic specification direction."
        ],
        [
          "Which battery applications do your AGM separators support?",
          "Our AGM glass fiber separators are discussed for VRLA, UPS, motorcycle, automotive and energy storage lead-acid battery applications."
        ],
        [
          "What information should I send for a quotation?",
          "Battery application, roll or sheet format, target thickness, width or sheet size, estimated quantity and test requirements are helpful."
        ]
      ]
    },
    footer: {
      description:
        "AGM glass fiber separator manufacturer serving lead-acid battery producers and trading partners worldwide.",
      wechat: "Official WeChat account",
      mobile: "Mobile website",
      columns: {
        Company: [
          ["About Manufacturing", "/#company"],
          ["Quality Control", "/quality-control/agm-separator-testing/"],
          ["Export Support", "/#contact"]
        ],
        Products: [
          ["AGM Separator Rolls", "/products/agm-separator-rolls/"],
          ["Custom Thickness", "/products/agm-separator/"],
          ["Custom Width", "/products/agm-separator/"]
        ],
        Applications: [
          ["VRLA", "/applications/agm-separator-for-vrla-battery/"],
          ["UPS", "/applications/agm-separator-for-ups-battery/"],
          ["Automotive", "/applications/agm-separator-for-vrla-battery/"],
          ["Energy Storage", "/applications/agm-separator-for-energy-storage-battery/"]
        ],
        Contact: [
          ["Request a Sample", "/request-agm-separator-sample/"],
          ["Technical Inquiry", "/#contact"],
          ["Technical Capability PDF", "/downloads/viking-agm-technical-capability.pdf"]
        ]
      },
      logo: {
        src: "/images/viking-logo-footer-320.webp",
        alt: "Viking Technology logo",
        width: 320,
        height: 320
      },
      qrImages: [
        ["Official WeChat account", "/images/qrcode_for_logo.jpg"],
        ["Mobile website", "/images/website-logo-180.webp"]
      ]
    }
  },
  zh: {
    nav: {
      company: "公司",
      products: "产品",
      applications: "应用",
      quality: "质量",
      contact: "联系"
    },
    language: "EN",
    hero: {
      badge: "湖北维京科技有限公司",
      title: ["AGM 玻璃纤维隔板", "专业制造商"],
      subtitle:
        "专注为铅酸电池生产企业提供 AGM 玻璃纤维隔板制造与稳定供货。",
      quote: "获取报价",
      products: "查看产品",
      proof: ["AGM 玻璃纤维隔板", "生产过程控制", "具备出口供应能力"],
      image: {
        src: "/images/agm-hero-production-1600.webp",
        alt: "AGM 隔板生产线",
        width: 1600,
        height: 1000
      }
    },
    video: {
      eyebrow: "工厂视频",
      title: "1 分钟了解维京 AGM 隔板生产能力",
      text:
        "快速查看 AGM 隔板生产、卷材处理、质量检测和包装出运等现场画面，便于客户初步了解工厂能力。",
      duration: "1 分钟工厂宣传片",
      play: "播放视频",
      close: "关闭视频",
      aria: "播放维京 AGM 工厂宣传片"
    },
    stats: [
      { value: "AGM", label: "玻璃纤维隔板制造" },
      { value: "OEM", label: "支持卷材规格沟通" },
      { value: "QC", label: "检测与过程跟进" }
    ],
    company: {
      eyebrow: "公司概览",
      title: "专注超细玻璃纤维隔板的科技型企业",
      text: [
        "湖北维京科技有限公司成立于2015年12月，注册资本3000万元，位于湖北省鄂州市经济技术开发区，占地面积65亩，是一家专注于超细玻璃纤维隔板研发、生产与销售的科技型企业。",
        "公司主要生产各类AGM隔板产品，年产能约4000吨，拥有多条国内先进的AGM隔板生产线，并配备完善的过程控制、检测检验和质量管理体系。公司已通过ISO9001:2015质量管理体系认证，产品可根据客户需求进行定制化生产，广泛服务于铅酸蓄电池相关应用领域。",
        "维京科技始终坚持以客户满意为核心，以稳定品质、准时交付和持续改进为目标，致力于为客户提供可靠的产品与高效的服务，成为客户值得信赖的长期合作伙伴。"
      ],
      imageLabel: "湖北维京科技办公及制造基地",
      image: {
        src: "/images/viking-company-building-900.webp",
        alt: "湖北维京科技办公及制造基地",
        width: 900,
        height: 675
      },
      cards: [
        ["2015年成立", "注册资本3000万元，长期专注AGM隔板相关产品。"],
        ["65亩厂区", "位于湖北省鄂州市经济技术开发区。"],
        ["约4000吨年产能", "多条国内先进AGM隔板生产线支撑稳定供货。"],
        ["ISO9001:2015", "已通过质量管理体系认证，支持客户供应商审核。"],
        ["定制化生产", "可根据客户需求进行规格和应用场景适配。"]
      ]
    },
    values: {
      eyebrow: "产品价值",
      title: "面向稳定电池性能的材料设计",
      text:
        "我们的 AGM 隔板注重吸液稳定性、装配压缩表现与批量一致性，并通过从原料审核到成品放行的过程控制支撑稳定供货。",
      items: [
        ["高吸液性", "电解液吸收速度快，保持能力均匀稳定。"],
        ["低电阻", "有助于电流传导效率和电池性能稳定。"],
        ["厚度稳定", "厚度控制一致，便于极群装配和压缩管理。"],
        ["拉伸强度高", "适合分切、转化及电池装配过程中的材料搬运。"],
        ["品质一致", "通过批次控制满足客户连续生产需求。"]
      ],
      images: [
        ["成品隔板卷", "适用于电池生产和转化工序的 AGM 隔板卷材。", "/images/viking-finished-separator-roll-900.webp"],
        ["隔板切片", "用于规格评估、样品沟通和电池装配确认的精切片材。", "/images/viking-separator-sheets-900.webp"]
      ]
    },
    applications: {
      eyebrow: "应用场景",
      title: "服务多个铅酸电池核心应用领域",
      items: ["VRLA 电池", "UPS 电池", "摩托车电池", "汽车电池", "储能系统"]
    },
    factory: {
      eyebrow: "工厂能力",
      title: "客户可查看的生产证据",
      text:
        "车间设备、现场过程监控和卷材处理能力，让海外客户更直观了解隔板材料的生产、检测与出运准备过程。",
      items: [
        ["卷对卷生产", "生产场景支持持续性隔板供应沟通。"],
        ["现场过程监控", "设备与生产读数让过程跟进更具体。"],
        ["包装与出运", "可围绕卷径、包装方式和出口节奏进行确认。"],
        ["规格定制", "可沟通厚度、宽度、卷径及不同应用要求。"]
      ],
      image: {
        src: "/images/agm-factory-capability-1200.webp",
        alt: "AGM 隔板生产车间",
        width: 1200,
        height: 900
      }
    },
    process: {
      eyebrow: "制造流程",
      title: "从原料选择到客户跟进",
      text:
        "制造流程连接原料选择、制浆、成型、检验、质量分析与客户跟进，形成可沟通、可追踪的生产控制路径。",
      steps: [
        "原料选择",
        "来料检验",
        "纤维与水处理",
        "制浆准备",
        "成型、烘干与复合",
        "分切与固定",
        "质量分析",
        "产品出厂",
        "客户跟进"
      ],
      image: {
        src: "/images/manufacturing-process-1400.webp",
        alt: "AGM 隔板制造流程图",
        width: 1400,
        height: 1000
      }
    },
    quality: {
      eyebrow: "质量控制",
      title: "证照、检测与出厂闭环",
      text:
        "质量保障以闭环方式呈现：资质材料、过程检验、成品分析、出厂控制和客户反馈，帮助客户更清楚评估合作基础。",
      items: ["资质材料可供核验", "来料与过程检验", "成品质量分析", "出厂与客户跟进"],
      image: {
        src: "/images/agm-quality-control-1200.webp",
        alt: "AGM 隔板质量检测",
        width: 1200,
        height: 900
      }
    },
    certifications: {
      eyebrow: "资质认证",
      title: "支持客户尽调的资质材料",
      text:
        "公司可提供营业执照及认证材料用于客户尽调；证书名称、编号和有效期以原始文件确认为准。",
      items: ["营业执照材料", "管理体系认证材料", "产品或企业认定材料", "详细文件可按需提供"],
      note: "客户进行供应商审核时，可进一步确认原始文件中的证书细节。"
    },
    why: {
      eyebrow: "选择我们",
      title: "面向海外电池企业的务实制造合作伙伴",
      items: [
        ["制造经验", "专注铅酸电池 AGM 隔板材料应用。"],
        ["交期稳定", "生产与包装计划匹配重复出口订单需求。"],
        ["OEM / 定制支持", "围绕电池类型、工艺需求和卷材规格沟通方案。"],
        ["出口沟通能力", "为国际买家提供清晰的技术与商务响应。"]
      ]
    },
      form: {
        eyebrow: "询盘",
        title: "留下联系方式",
        text:
          "先留下联系方式即可，我们会进一步沟通厚度、宽度、数量和应用需求。",
        hints: ["微信或手机号即可开始沟通", "我们会协助确认合适的 AGM 隔板规格", "厚度、宽度和数量可后续沟通"],
        fields: {
        name: "姓名",
        contact: "微信或手机号",
        company: "公司",
        interestedProduct: "感兴趣产品",
        message: "补充说明"
      },
      placeholders: {
        name: "您的姓名",
        contact: "微信号或手机号",
        company: "公司名称",
        interestedProduct: "AGM 隔板卷材、片材或暂不确定",
        message: "可选：电池应用、数量、样品需求或技术问题"
      },
      submit: "提交联系方式",
      submitting: "发送中...",
      success: "感谢您留下联系方式，我们会尽快联系您确认 AGM 隔板需求。",
      required: "请先填写姓名和微信或手机号。",
      emailFallback:
        "已为您打开邮件客户端并填入联系方式，请发送邮件完成询盘。",
      failure: "抱歉，询盘暂时未能发送，请稍后再试。"
    },
    faq: {
      eyebrow: "常见问题",
      title: "询价 AGM 隔板前的常见问题",
      items: [
        [
          "是否可以定制 AGM 隔板厚度或宽度？",
          "可以。厚度、宽度、卷材形式和片材尺寸都可以结合客户电池设计和生产工艺沟通。"
        ],
        [
          "批量采购前是否可以沟通样品？",
          "可以在确认产品形式、目标应用和基本规格方向后进行样品沟通。"
        ],
        [
          "AGM 隔板适用于哪些电池应用？",
          "可围绕 VRLA、UPS、摩托车、汽车启动和储能等铅酸电池应用沟通 AGM 玻璃纤维隔板。"
        ],
        [
          "询价时需要提供哪些信息？",
          "电池应用、卷材或片材形式、目标厚度、宽度或片材尺寸、预计数量和检测要求会有帮助。"
        ]
      ]
    },
    footer: {
      description:
        "AGM 玻璃纤维隔板制造商，服务全球铅酸电池生产企业和贸易合作伙伴。",
      wechat: "官方微信公众号",
      mobile: "移动官网",
      columns: {
        公司: [
          ["制造能力", "/zh/#company"],
          ["质量控制", "/zh/quality-control/agm-separator-testing/"],
          ["出口支持", "/zh/#contact"]
        ],
        产品: [
          ["AGM 隔板卷材", "/zh/products/agm-separator-rolls/"],
          ["定制厚度", "/zh/products/agm-separator/"],
          ["定制宽度", "/zh/products/agm-separator/"]
        ],
        应用: [
          ["VRLA", "/zh/applications/agm-separator-for-vrla-battery/"],
          ["UPS", "/zh/applications/agm-separator-for-ups-battery/"],
          ["汽车", "/zh/applications/agm-separator-for-vrla-battery/"],
          ["储能", "/zh/applications/agm-separator-for-energy-storage-battery/"]
        ],
        联系: [
          ["申请样品", "/zh/request-agm-separator-sample/"],
          ["技术询盘", "/zh/#contact"],
          ["技术能力 PDF", "/downloads/viking-agm-technical-capability.pdf"]
        ]
      },
      logo: {
        src: "/images/viking-logo-footer-320.webp",
        alt: "维京科技 logo",
        width: 320,
        height: 320
      },
      qrImages: [
        ["官方微信公众号", "/images/qrcode_for_logo.jpg"],
        ["移动官网", "/images/website-logo-180.webp"]
      ]
    }
  },
  vi: {
    nav: {
      company: "Công ty",
      products: "Sản phẩm",
      applications: "Ứng dụng",
      quality: "Chất lượng",
      contact: "Liên hệ"
    },
    language: "EN",
    hero: {
      badge: "Viking AGM · Nhà sản xuất",
      title: ["Nhà sản xuất chuyên nghiệp", "tấm ngăn sợi thủy tinh AGM"],
      subtitle:
        "Tập trung sản xuất và cung cấp ổn định tấm ngăn sợi thủy tinh AGM cho các nhà sản xuất ắc quy axit-chì.",
      quote: "Yêu cầu báo giá",
      products: "Xem sản phẩm",
      proof: [
        "Tấm ngăn sợi thủy tinh AGM",
        "Kiểm soát quy trình sản xuất",
        "Hỗ trợ cung ứng xuất khẩu"
      ],
      image: {
        src: "/images/agm-hero-production-1600.webp",
        alt: "Dây chuyền sản xuất tấm ngăn AGM",
        width: 1600,
        height: 1000
      }
    },
    video: {
      eyebrow: "Tổng quan nhà máy",
      title: "Xem nhà máy Viking AGM trong 1 phút",
      text:
        "Hình ảnh thực tế về sản xuất tấm ngăn AGM, xử lý cuộn, kiểm tra chất lượng và chuẩn bị đóng gói để người mua đánh giá.",
      duration: "Video nhà máy 1 phút",
      play: "Phát video",
      close: "Đóng video",
      aria: "Phát video tổng quan nhà máy Viking AGM"
    },
    stats: [
      { value: "AGM", label: "Sản xuất tấm ngăn sợi thủy tinh" },
      { value: "OEM", label: "Trao đổi quy cách cuộn và tấm" },
      { value: "QC", label: "Kiểm tra và theo dõi quy trình" }
    ],
    company: {
      eyebrow: "Tổng quan công ty",
      title: "Nhà sản xuất tấm ngăn AGM định hướng công nghệ tại Hồ Bắc",
      text: [
        "Công ty TNHH Công nghệ Hubei Viking được thành lập vào tháng 12 năm 2015 với vốn đăng ký 30 triệu NDT. Nhà máy đặt tại Khu phát triển kinh tế và công nghệ Ngạc Châu, tỉnh Hồ Bắc, trên diện tích khoảng 65 mẫu Trung Quốc, tập trung nghiên cứu, sản xuất và kinh doanh tấm ngăn sợi thủy tinh siêu mịn.",
        "Công ty chủ yếu sản xuất các sản phẩm tấm ngăn AGM với công suất hằng năm khoảng 4.000 tấn. Nhiều dây chuyền sản xuất AGM cùng hệ thống kiểm soát quy trình, kiểm tra và quản lý chất lượng hỗ trợ cung ứng theo lô.",
        "Viking Technology đã đạt chứng nhận hệ thống quản lý chất lượng ISO9001:2015. Quy cách sản phẩm có thể được trao đổi theo yêu cầu khách hàng và ứng dụng ắc quy axit-chì."
      ],
      imageLabel: "Văn phòng và cơ sở sản xuất của Hubei Viking Technology",
      image: {
        src: "/images/viking-company-building-900.webp",
        alt: "Văn phòng và cơ sở sản xuất của Hubei Viking Technology",
        width: 900,
        height: 675
      },
      cards: [
        [
          "Thành lập năm 2015",
          "Vốn đăng ký 30 triệu NDT và tập trung lâu dài vào sản xuất tấm ngăn AGM."
        ],
        [
          "Khu sản xuất khoảng 65 mẫu",
          "Đặt tại Khu phát triển kinh tế và công nghệ Ngạc Châu, tỉnh Hồ Bắc."
        ],
        [
          "Công suất khoảng 4.000 tấn/năm",
          "Nhiều dây chuyền sản xuất AGM hỗ trợ cung ứng ổn định theo lô."
        ],
        [
          "Chứng nhận ISO9001:2015",
          "Hệ thống quản lý chất lượng hỗ trợ quá trình đánh giá nhà cung cấp."
        ],
        [
          "Sản xuất theo quy cách",
          "Có thể trao đổi độ dày, chiều rộng và dạng sản phẩm theo ứng dụng."
        ]
      ]
    },
    values: {
      eyebrow: "Giá trị sản phẩm",
      title: "Hướng đến hiệu suất ắc quy ổn định",
      text:
        "Tấm ngăn AGM được phát triển với trọng tâm là khả năng hút axit, đặc tính nén và tính nhất quán giữa các lô, được hỗ trợ bằng kiểm soát từ nguyên liệu đến khi xuất xưởng.",
      items: [
        [
          "Khả năng hút axit cao",
          "Hấp thụ điện phân nhanh và giữ phân bố tương đối đồng đều trên vật liệu."
        ],
        [
          "Điện trở thấp",
          "Được thiết kế để hỗ trợ dẫn dòng và hiệu suất của ắc quy."
        ],
        [
          "Độ dày ổn định",
          "Kiểm soát độ dày giúp lắp ráp bản cực và quản lý độ nén."
        ],
        [
          "Độ bền kéo phù hợp",
          "Hỗ trợ quá trình xẻ cuộn, cắt và lắp ráp trên dây chuyền."
        ],
        [
          "Chất lượng nhất quán",
          "Kiểm soát giữa các lô cho nhu cầu sản xuất hàng loạt."
        ]
      ],
      images: [
        [
          "Cuộn tấm ngăn thành phẩm",
          "Cuộn AGM chuẩn bị cho dây chuyền sản xuất và gia công ắc quy.",
          "/images/viking-finished-separator-roll-900.webp"
        ],
        [
          "Tấm ngăn cắt sẵn",
          "Tấm cắt theo quy cách để đánh giá mẫu và trao đổi lắp ráp.",
          "/images/viking-separator-sheets-900.webp"
        ]
      ]
    },
    applications: {
      eyebrow: "Ứng dụng",
      title: "Vật liệu tấm ngăn cho các phân khúc ắc quy axit-chì chính",
      items: [
        "Ắc quy VRLA",
        "Ắc quy UPS",
        "Ắc quy xe máy",
        "Ắc quy khởi động ô tô",
        "Hệ thống lưu trữ năng lượng"
      ]
    },
    factory: {
      eyebrow: "Năng lực sản xuất",
      title: "Bằng chứng sản xuất để người mua đánh giá",
      text:
        "Thiết bị xưởng, theo dõi trên dây chuyền và năng lực xử lý cuộn giúp khách hàng hiểu rõ hơn cách vật liệu được sản xuất, kiểm tra và chuẩn bị giao hàng.",
      items: [
        [
          "Sản xuất liên tục dạng cuộn",
          "Hình ảnh dây chuyền hỗ trợ trao đổi về cung ứng vật liệu liên tục."
        ],
        [
          "Theo dõi tại dây chuyền",
          "Thiết bị và thông số sản xuất giúp việc theo dõi quy trình cụ thể hơn."
        ],
        [
          "Đóng gói và giao hàng",
          "Có thể trao đổi kích thước cuộn, phương án đóng gói và lịch xuất hàng."
        ],
        [
          "Quy cách theo yêu cầu",
          "Có thể xem xét độ dày, chiều rộng, dạng cuộn và yêu cầu theo ứng dụng."
        ]
      ],
      image: {
        src: "/images/agm-factory-capability-1200.webp",
        alt: "Xưởng sản xuất tấm ngăn AGM",
        width: 1200,
        height: 900
      }
    },
    process: {
      eyebrow: "Quy trình sản xuất",
      title: "Từ lựa chọn nguyên liệu đến theo dõi khách hàng",
      text:
        "Quy trình kết nối lựa chọn nguyên liệu, chuẩn bị bột sợi, tạo hình, kiểm tra, phân tích chất lượng và theo dõi khách hàng.",
      steps: [
        "Lựa chọn nguyên liệu",
        "Kiểm tra đầu vào",
        "Xử lý sợi và nước",
        "Chuẩn bị bột sợi",
        "Tạo hình, sấy và ghép",
        "Xẻ cuộn và cố định",
        "Phân tích chất lượng",
        "Xuất xưởng",
        "Theo dõi khách hàng"
      ],
      image: {
        src: "/images/manufacturing-process-1400.webp",
        alt: "Sơ đồ quy trình sản xuất tấm ngăn AGM",
        width: 1400,
        height: 1000
      }
    },
    quality: {
      eyebrow: "Kiểm soát chất lượng",
      title: "Chứng nhận, kiểm tra và quy trình xuất xưởng",
      text:
        "Bảo đảm chất lượng gồm tài liệu chứng nhận, kiểm tra trong quá trình, phân tích thành phẩm, kiểm soát xuất xưởng và phản hồi khách hàng.",
      items: [
        "Tài liệu chứng nhận để đánh giá",
        "Kiểm tra đầu vào và trong quá trình",
        "Phân tích chất lượng thành phẩm",
        "Xuất xưởng và theo dõi khách hàng"
      ],
      image: {
        src: "/images/agm-quality-control-1200.webp",
        alt: "Kiểm tra chất lượng tấm ngăn AGM",
        width: 1200,
        height: 900
      }
    },
    certifications: {
      eyebrow: "Chứng nhận và tuân thủ",
      title: "Tài liệu phục vụ đánh giá nhà cung cấp",
      text:
        "Giấy phép kinh doanh và tài liệu chứng nhận có thể được cung cấp để người mua đánh giá. Tên, số và thời hạn cụ thể được xác nhận theo tài liệu gốc.",
      items: [
        "Tài liệu giấy phép kinh doanh",
        "Tài liệu chứng nhận hệ thống quản lý",
        "Tài liệu công nhận sản phẩm hoặc doanh nghiệp",
        "Tài liệu chi tiết theo yêu cầu"
      ],
      note:
        "Tài liệu gốc có thể được cung cấp để xác nhận chi tiết trong quá trình đánh giá nhà cung cấp."
    },
    why: {
      eyebrow: "Vì sao chọn chúng tôi",
      title: "Đối tác sản xuất thực tế cho doanh nghiệp ắc quy quốc tế",
      items: [
        [
          "Kinh nghiệm sản xuất",
          "Tập trung vào vật liệu tấm ngăn AGM cho ứng dụng ắc quy axit-chì."
        ],
        [
          "Kế hoạch giao hàng",
          "Lịch sản xuất và đóng gói được trao đổi theo nhu cầu đơn hàng."
        ],
        [
          "Hỗ trợ OEM / quy cách riêng",
          "Trao đổi theo loại ắc quy, quy trình và dạng cuộn."
        ],
        [
          "Giao tiếp xuất khẩu",
          "Phản hồi kỹ thuật và thương mại rõ ràng cho người mua quốc tế."
        ]
      ]
    },
    form: {
      eyebrow: "Yêu cầu",
      title: "Để lại thông tin liên hệ",
      text:
        "Bạn chỉ cần để lại thông tin liên hệ. Đội ngũ sẽ tiếp tục trao đổi về độ dày, chiều rộng, số lượng và ứng dụng.",
      hints: [
        "Email, WhatsApp hoặc điện thoại là đủ để bắt đầu",
        "Chúng tôi hỗ trợ xác nhận quy cách phù hợp",
        "Độ dày, chiều rộng và số lượng có thể trao đổi sau"
      ],
      fields: {
        name: "Họ và tên",
        contact: "Email / WhatsApp / Điện thoại",
        company: "Công ty",
        interestedProduct: "Sản phẩm quan tâm",
        message: "Nội dung"
      },
      placeholders: {
        name: "Họ và tên của bạn",
        contact: "Email, WhatsApp hoặc số điện thoại",
        company: "Tên công ty",
        interestedProduct: "Tấm ngăn AGM dạng cuộn, dạng tấm hoặc chưa xác định",
        message:
          "Không bắt buộc: ứng dụng ắc quy, số lượng, yêu cầu mẫu hoặc câu hỏi kỹ thuật"
      },
      submit: "Gửi thông tin liên hệ",
      submitting: "Đang gửi...",
      success:
        "Cảm ơn bạn. Chúng tôi sẽ liên hệ để xác nhận yêu cầu tấm ngăn AGM.",
      required: "Vui lòng nhập họ tên và thông tin liên hệ.",
      emailFallback:
        "Ứng dụng email đã được mở với thông tin đã chuẩn bị. Vui lòng gửi email để hoàn tất.",
      failure:
        "Hiện không thể gửi yêu cầu. Vui lòng thử lại sau hoặc liên hệ trực tiếp."
    },
    faq: {
      eyebrow: "Câu hỏi thường gặp",
      title: "Các câu hỏi trước khi yêu cầu hỗ trợ tấm ngăn AGM",
      items: [
        [
          "Có thể trao đổi độ dày hoặc chiều rộng theo yêu cầu không?",
          "Có. Độ dày, chiều rộng, dạng cuộn và kích thước tấm có thể được xem xét theo thiết kế ắc quy và quy trình sản xuất."
        ],
        [
          "Có thể yêu cầu mẫu trước đơn hàng số lượng lớn không?",
          "Có thể trao đổi mẫu sau khi xác nhận dạng sản phẩm, ứng dụng và hướng quy cách cơ bản."
        ],
        [
          "Tấm ngăn AGM phù hợp với những ứng dụng nào?",
          "Có thể trao đổi cho ắc quy axit-chì VRLA, UPS, xe máy, khởi động ô tô và lưu trữ năng lượng."
        ],
        [
          "Cần cung cấp thông tin gì để nhận báo giá?",
          "Ứng dụng, dạng cuộn hoặc tấm, độ dày, chiều rộng hoặc kích thước tấm, số lượng dự kiến và yêu cầu thử nghiệm sẽ hữu ích."
        ]
      ]
    },
    footer: {
      description:
        "Nhà sản xuất tấm ngăn sợi thủy tinh AGM phục vụ các nhà sản xuất và đối tác thương mại ắc quy axit-chì.",
      wechat: "Tài khoản WeChat chính thức",
      mobile: "Website di động",
      columns: {
        "Công ty": [
          ["Giới thiệu sản xuất", "/vi/#company"],
          ["Liên hệ", "/vi/#contact"]
        ],
        "Sản phẩm": [
          ["Tấm ngăn AGM", "/vi/products/agm-separator/"],
          ["Dạng cuộn và tấm", "/vi/products/agm-separator/"]
        ],
        "Ứng dụng": [
          [
            "Ắc quy xe máy",
            "/vi/applications/agm-separator-for-motorcycle-battery/"
          ]
        ],
        "Liên hệ": [
          ["Yêu cầu mẫu", "/vi/request-agm-separator-sample/"],
          ["Yêu cầu kỹ thuật", "/vi/#contact"],
          [
            "Hồ sơ kỹ thuật EN/ZH",
            "/downloads/viking-agm-technical-capability.pdf"
          ]
        ]
      },
      logo: {
        src: "/images/viking-logo-footer-320.webp",
        alt: "Logo Viking Technology",
        width: 320,
        height: 320
      },
      qrImages: [
        ["Tài khoản WeChat chính thức", "/images/qrcode_for_logo.jpg"],
        ["Website di động", "/images/website-logo-180.webp"]
      ]
    }
  },
} as const;

const copy: Record<SiteLocale, any> = {
  ...baseCopy,
  ar: {
    ...baseCopy.en,
    nav: { company: "الشركة", products: "المنتجات", applications: "التطبيقات", quality: "الجودة", contact: "اتصل بنا" },
    language: "العربية",
    hero: { ...baseCopy.en.hero, badge: "شركة هوبي فايكينغ للتكنولوجيا المحدودة", title: ["شركة متخصصة في تصنيع", "فواصل AGM من الألياف الزجاجية"], subtitle: "تصنيع وتوريد مستقر لفواصل AGM من الألياف الزجاجية لمصنعي بطاريات الرصاص الحمضية.", quote: "اطلب عرضًا", products: "عرض المنتجات", proof: ["فواصل AGM من الألياف الزجاجية", "إنتاج مضبوط بالعمليات", "توريد للتصدير"], image: { ...baseCopy.en.hero.image, alt: "خط إنتاج فواصل AGM" } },
    video: { eyebrow: "نظرة عامة على المصنع", title: "شاهد جولة فايكينغ AGM في المصنع خلال دقيقة واحدة", text: "نظرة سريعة على إنتاج فواصل AGM ومناولة اللفائف وفحص الجودة والتعبئة.", duration: "فيديو مصنع لمدة دقيقة", play: "تشغيل الفيديو", close: "إغلاق الفيديو", aria: "تشغيل فيديو نظرة عامة على مصنع Viking AGM" },
    stats: [{ value: "AGM", label: "تصنيع فواصل الألياف الزجاجية" }, { value: "OEM", label: "مناقشة اللفائف والألواح حسب المواصفات" }, { value: "QC", label: "الفحص ومتابعة العملية" }],
    company: {
      ...baseCopy.en.company, eyebrow: "نبذة عن الشركة", title: "شركة تصنيع فواصل AGM قائمة على التقنية في هوبي",
      text: ["تأسست شركة Hubei Viking Technology Co., Ltd. في ديسمبر 2015 برأس مال مسجل قدره 30 مليون يوان. تقع في منطقة إيتشو للتنمية الاقتصادية والتكنولوجية بمقاطعة هوبي، على مساحة تقارب 65 مو، وتركز على البحث وإنتاج وبيع فواصل الألياف الزجاجية فائقة الدقة.", "تنتج الشركة أساساً فواصل AGM بطاقة سنوية تقارب 4000 طن. وتشغّل عدة خطوط إنتاج لفواصل AGM في الصين، مع أنظمة لمتابعة العمليات والفحص وإدارة الجودة.", "حصلت Viking Technology على شهادة نظام إدارة الجودة ISO9001:2015. يمكن مناقشة تصنيع المواصفات حسب متطلبات العملاء وتطبيقات بطاريات الرصاص الحمضية."],
      imageLabel: "مبنى الشركة وقاعدة تصنيع Hubei Viking Technology", image: { ...baseCopy.en.company.image, alt: "مبنى شركة Viking وقاعدة التصنيع" },
      cards: [["تأسست عام 2015", "رأس مال مسجل 30 مليون يوان وتركيز مستمر على تصنيع فواصل AGM."], ["موقع إنتاج بمساحة 65 مو تقريباً", "في منطقة إيتشو للتنمية الاقتصادية والتكنولوجية بمقاطعة هوبي."], ["طاقة سنوية تقارب 4000 طن", "عدة خطوط إنتاج تدعم تنسيق التوريد على دفعات."], ["ISO9001:2015", "شهادة نظام إدارة الجودة تدعم مراجعة المورد لدى العميل."], ["تصنيع حسب المواصفة", "مناقشة المنتجات وفق متطلبات العميل والتطبيق."]]
    },
    values: {
      eyebrow: "خصائص المنتج", title: "مادة مصممة لدعم اتساق أداء البطارية", text: "تُطوّر فواصل AGM لامتصاص مستقر وسلوك ضغط مناسب وأداء قابل للتكرار، مع متابعة العملية من مراجعة المواد إلى الإفراج عن المنتج النهائي. تُؤكد الملاءمة وفق اختبار العميل والبطارية كاملة.",
      items: [["الامتصاص", "امتصاص الإلكتروليت وتوزيعه عبر شبكة الفاصل وفق التصميم."], ["المقاومة الكهربائية", "مناقشة انتقال الأيونات وأهداف الأداء ضمن شروط قياس محددة."], ["ثبات السماكة", "ضبط الأبعاد لدعم تجميع الألواح وحالة الضغط."], ["مقاومة الشد", "مناولة مناسبة للتحويل والقطع وخطوط التجميع."], ["اتساق الجودة", "متابعة الدفعات للعملاء الذين يحتاجون إلى توريد إنتاج متكرر."]],
      images: [["لفافة فاصل نهائية", "لفائف AGM لإنتاج البطاريات وخطوط التحويل.", "/images/viking-finished-separator-roll-900.webp"], ["ألواح الفاصل", "ألواح مقصوصة لمراجعة المواصفات ومناقشة العينات.", "/images/viking-separator-sheets-900.webp"]]
    },
    factory: {
      ...baseCopy.en.factory, eyebrow: "القدرات التصنيعية", title: "مشاهد إنتاج يمكن للمشتري مراجعتها", text: "توضح معدات الورشة ومتابعة الخط ومناولة اللفائف كيفية تصنيع المادة وفحصها وتجهيزها للشحن، وتدعم النقاش الفني مع العملاء.",
      items: [["الإنتاج المستمر", "مشاهد التصنيع تدعم مناقشة استمرارية توريد الفاصل."], ["متابعة الخط", "قراءات المعدات والإنتاج تجعل مراجعة العملية أكثر وضوحاً."], ["التعبئة والشحن", "مراجعة أبعاد اللفائف وطريقة التعبئة وجدول التصدير."], ["المواصفات الخاصة", "مناقشة السماكة والعرض والشكل ومتطلبات التطبيق."]], image: { ...baseCopy.en.factory.image, alt: "ورشة تصنيع فواصل AGM" }
    },
    process: {
      ...baseCopy.en.process, eyebrow: "عملية التصنيع", title: "من اختيار المواد إلى متابعة العميل", text: "يربط سير العمل اختيار المواد وتحضير المعلق والتشكيل والفحص وتحليل الجودة ومتابعة العميل ضمن عملية إنتاج منسقة.",
      steps: ["اختيار المواد", "فحص المواد الواردة", "معالجة الألياف والمياه", "تحضير المعلق", "التشكيل والتجفيف والمعالجة", "الشق والتجهيز", "تحليل الجودة", "الإفراج عن المنتج", "متابعة العميل"], image: { ...baseCopy.en.process.image, alt: "مخطط عملية تصنيع فواصل AGM" }
    },
    quality: {
      ...baseCopy.en.quality, eyebrow: "مراقبة الجودة", title: "الوثائق والفحص والإفراج عن المنتج", text: "ترتبط وثائق التأهيل بفحص العملية وتحليل المنتج النهائي وضبط الإفراج والتغذية الراجعة من العميل.", items: ["وثائق الشهادات متاحة للمراجعة", "فحص الواردات وأثناء الإنتاج", "تحليل جودة المنتج النهائي", "الإفراج ومتابعة العميل"], image: { ...baseCopy.en.quality.image, alt: "اختبار جودة فواصل AGM" }
    },
    certifications: {
      eyebrow: "الشهادات ووثائق التأهيل", title: "مواد لمراجعة المورد لدى المشتري", text: "تتوفر وثائق الترخيص والشهادات لمراجعة المشتري. يمكن تأكيد أسماء الشهادات وأرقامها وصلاحيتها من المستندات الأصلية عند الطلب.", items: ["وثائق الترخيص التجاري", "وثائق شهادات نظام الإدارة", "وثائق اعتماد المنتج أو المنشأة", "تفاصيل المستندات عند الطلب"], note: "يمكن تقديم الأصول لتأكيد تفاصيل الشهادات أثناء مراجعة المورد."
    },
    why: {
      eyebrow: "التعاون مع Viking", title: "شريك تصنيع لفرق إنتاج البطاريات خارج الصين", items: [["خبرة التصنيع", "تركيز على فواصل AGM لتطبيقات البطاريات الرصاصية."], ["تنسيق التسليم", "ربط جداول الإنتاج والتعبئة بطلبات التصدير المتكررة."], ["دعم المواصفات وOEM", "مناقشة نوع البطارية والعملية وشكل اللفائف."], ["التواصل للتصدير", "توضيح المسائل الفنية والتجارية للمشترين الدوليين."]]
    },
    form: {
      eyebrow: "الاستفسار", title: "أرسل بيانات التواصل", text: "أرسل وسيلة التواصل أولاً. يتابع الفريق معك السماكة والعرض والكمية وتفاصيل التطبيق.", hints: ["يكفي البريد أو WhatsApp أو الهاتف للبدء", "يساعد الفريق في مراجعة المواصفة المناسبة", "يمكن مناقشة السماكة والعرض والكمية لاحقاً"],
      fields: { name: "الاسم", contact: "البريد / WhatsApp / الهاتف", company: "الشركة", interestedProduct: "المنتج المطلوب", message: "الرسالة" }, placeholders: { name: "الاسم الكامل", contact: "البريد أو WhatsApp أو رقم الهاتف", company: "اسم الشركة", interestedProduct: "لفائف أو ألواح AGM أو لم يُحدد بعد", message: "اختياري: التطبيق أو الكمية أو العينات أو الأسئلة الفنية" }, submit: "إرسال بيانات التواصل", submitting: "جارٍ الإرسال...", success: "شكراً. سنتواصل لتأكيد متطلبات فاصل AGM.", required: "يرجى إدخال الاسم ووسيلة التواصل.", emailFallback: "فُتح برنامج البريد مع التفاصيل؛ أرسل الرسالة لإكمال الاستفسار.", failure: "تعذر الإرسال حالياً. يرجى المحاولة لاحقاً."
    },
    faq: {
      eyebrow: "الأسئلة الشائعة", title: "أسئلة قبل طلب دعم فاصل AGM", items: [["هل يمكن تخصيص السماكة أو العرض؟", "نعم، يمكن مناقشة السماكة والعرض وشكل اللفائف وأبعاد الألواح وفق تصميم البطارية وعملية إنتاج العميل."], ["هل يمكن مناقشة عينات قبل الكميات الكبيرة؟", "تبدأ مناقشة العينة بعد تحديد شكل المنتج والتطبيق واتجاه المواصفة الأساسي."], ["ما التطبيقات التي تدعمها فواصل AGM؟", "يمكن مناقشة الفواصل لتطبيقات VRLA وUPS والدراجات والسيارات وتخزين الطاقة في البطاريات الرصاصية، وفق التصميم والتحقق."], ["ما المعلومات اللازمة للعرض؟", "التطبيق وشكل اللفائف أو الألواح والسماكة والعرض أو الأبعاد والكمية المتوقعة ومتطلبات الاختبار."]]
    },
    footer: {
      ...baseCopy.en.footer, description: "تصنيع فواصل AGM من الألياف الزجاجية لمصنعي بطاريات الرصاص الحمضية وشركاء التجارة.", wechat: "حساب WeChat الرسمي", mobile: "الموقع على الهاتف",
      columns: { "الشركة": [["حول التصنيع", "/ar/#company"], ["مراقبة الجودة", "/ar/quality-control/agm-separator-testing/"], ["دعم التصدير", "/ar/#contact"]], "المنتجات": [["لفائف AGM", "/ar/products/agm-separator-rolls/"], ["ألواح AGM", "/ar/products/agm-separator-sheets/"], ["مناقشة المواصفات", "/ar/products/agm-separator/"]], "التطبيقات": [["VRLA", "/ar/applications/agm-separator-for-vrla-battery/"], ["UPS", "/ar/applications/agm-separator-for-ups-battery/"], ["السيارات", "/ar/applications/agm-separator-for-vrla-battery/"], ["تخزين الطاقة", "/ar/applications/agm-separator-for-energy-storage-battery/"]], "التواصل": [["طلب عينة", "/ar/request-agm-separator-sample/"], ["استفسار فني", "/ar/#contact"], ["ملف القدرات الفنية EN/ZH", "/downloads/viking-agm-technical-capability.pdf"]] },
      qrImages: [["حساب WeChat الرسمي", "/images/qrcode_for_logo.jpg"], ["الموقع على الهاتف", "/images/website-logo-180.webp"]]
    },
    applications: { eyebrow: "التطبيقات", title: "مواد فواصل لقطاعات بطاريات الرصاص الحمضية الرئيسية", items: ["بطاريات VRLA", "بطاريات UPS", "بطاريات الدراجات النارية", "بطاريات السيارات", "أنظمة تخزين الطاقة"] }
  },
  ko: {
    ...baseCopy.en,
    nav: {
      company: "회사",
      products: "제품",
      applications: "적용 분야",
      quality: "품질",
      contact: "문의"
    },
    language: "한국어",
    hero: {
      ...baseCopy.en.hero,
      badge: "Viking AGM · 제조업체",
      title: ["전문 AGM 유리섬유", "분리막 제조업체"],
      subtitle:
        "납축전지 제조업체를 위한 AGM 유리섬유 분리막의 안정적인 생산과 공급에 집중합니다.",
      quote: "견적 요청",
      products: "제품 보기",
      proof: ["AGM 유리섬유 분리막", "공정 관리 생산", "수출 공급 지원"],
      image: {
        ...baseCopy.en.hero.image,
        alt: "AGM 분리막 생산 라인"
      }
    },
    video: {
      eyebrow: "공장 소개",
      title: "1분으로 보는 Viking AGM 공장",
      text:
        "AGM 분리막 생산, 롤 취급, 품질 검사와 포장 준비 과정을 실제 영상으로 확인할 수 있습니다.",
      duration: "1분 공장 영상",
      play: "영상 재생",
      close: "영상 닫기",
      aria: "Viking AGM 공장 소개 영상 재생"
    },
    stats: [
      { value: "AGM", label: "유리섬유 분리막 제조" },
      { value: "OEM", label: "롤 및 시트 사양 협의" },
      { value: "QC", label: "공정 검사 및 추적" }
    ],
    company: {
      ...baseCopy.en.company,
      eyebrow: "회사 소개",
      title: "후베이 소재 기술 기반 AGM 분리막 제조업체",
      text: [
        "후베이 바이킹 테크놀로지는 2015년 12월에 설립되었으며 등록 자본금은 3천만 위안입니다. 후베이성 어저우 경제기술개발구에 약 65무 규모의 생산 시설을 두고 초미세 유리섬유 분리막의 연구, 제조 및 판매에 집중합니다.",
        "주요 제품은 AGM 분리막이며 연간 생산 능력은 약 4,000톤입니다. 여러 AGM 생산 라인과 공정 관리, 검사 및 품질 관리 시스템을 통해 배치 공급을 지원합니다.",
        "Viking Technology는 ISO9001:2015 품질경영시스템 인증을 취득했습니다. 제품 사양은 고객 요구사항과 납축전지 적용 분야에 따라 협의할 수 있습니다."
      ],
      imageLabel: "Hubei Viking Technology 사무실 및 생산 시설",
      image: {
        ...baseCopy.en.company.image,
        alt: "Hubei Viking Technology 사무실 및 생산 시설"
      },
      cards: [
        ["2015년 설립", "등록 자본금 3천만 위안, AGM 분리막 제조에 지속적으로 집중."],
        ["약 65무 생산 부지", "후베이성 어저우 경제기술개발구에 위치."],
        ["연간 약 4,000톤", "여러 AGM 생산 라인이 안정적인 배치 공급을 지원."],
        ["ISO9001:2015", "공급업체 평가를 지원하는 품질경영시스템."],
        ["사양 협의 생산", "적용 분야에 따라 두께, 폭과 제품 형태를 협의."]
      ]
    },
    values: {
      ...baseCopy.en.values,
      eyebrow: "제품 가치",
      title: "안정적인 배터리 성능을 위한 소재",
      text:
        "원료부터 출하까지의 관리로 산 흡수 성능, 압축 특성 및 배치 간 일관성을 확인합니다.",
      items: [
        ["높은 산 흡수 성능", "전해액을 빠르게 흡수하고 소재 내부에 비교적 균일하게 유지합니다."],
        ["낮은 전기 저항", "배터리의 전도와 성능을 지원하도록 설계됩니다."],
        ["안정적인 두께", "두께 관리는 극판 조립과 압축 조건 관리에 도움이 됩니다."],
        ["적절한 인장 강도", "슬리팅, 절단 및 생산 라인 조립 공정을 지원합니다."],
        ["배치 일관성", "양산 요구를 위한 배치 간 품질 관리를 수행합니다."]
      ],
      images: [
        ["완성 분리막 롤", "배터리 생산 및 가공을 위해 준비된 AGM 롤.", "/images/viking-finished-separator-roll-900.webp"],
        ["사전 절단 시트", "샘플 평가와 조립 협의를 위한 규격 시트.", "/images/viking-separator-sheets-900.webp"]
      ]
    },
    applications: {
      eyebrow: "적용 분야",
      title: "주요 납축전지 분야용 분리막 소재",
      items: ["VRLA 배터리", "UPS 배터리", "오토바이 배터리", "자동차 시동 배터리", "에너지 저장 시스템"]
    },
    factory: {
      ...baseCopy.en.factory,
      eyebrow: "생산 역량",
      title: "구매자가 확인할 수 있는 제조 근거",
      text:
        "생산 설비, 라인 모니터링과 롤 취급 역량을 통해 소재의 생산, 검사 및 출하 준비 과정을 확인할 수 있습니다.",
      items: [
        ["연속 롤 생산", "연속 소재 공급을 위한 생산 라인을 확인할 수 있습니다."],
        ["라인 모니터링", "생산 설비와 공정 항목을 통해 공정 추적을 구체화합니다."],
        ["포장 및 출하", "롤 크기, 포장 방식과 출하 일정을 협의할 수 있습니다."],
        ["맞춤 사양", "두께, 폭, 롤 형태와 적용 요구사항을 검토할 수 있습니다."]
      ],
      image: {
        ...baseCopy.en.factory.image,
        alt: "AGM 분리막 생산 작업장"
      }
    },
    process: {
      ...baseCopy.en.process,
      eyebrow: "제조 공정",
      title: "원료 선정부터 고객 후속 관리까지",
      text:
        "원료 선정, 펄프 준비, 성형, 검사, 품질 분석과 고객 후속 관리를 연결하는 생산 공정입니다.",
      steps: ["원료 선정", "입고 검사", "섬유·수처리", "펄프 준비", "성형·건조·결합", "슬리팅 및 고정", "품질 분석", "출하", "고객 후속 관리"],
      image: {
        ...baseCopy.en.process.image,
        alt: "AGM 분리막 제조 공정"
      }
    },
    quality: {
      ...baseCopy.en.quality,
      eyebrow: "품질 관리",
      title: "인증, 검사 및 출하 관리",
      text:
        "인증 문서, 공정 검사, 완제품 분석, 출하 관리와 고객 피드백을 품질 관리에 포함합니다.",
      items: ["평가용 인증 문서", "입고 및 공정 검사", "완제품 품질 분석", "출하 및 고객 후속 관리"],
      image: {
        ...baseCopy.en.quality.image,
        alt: "AGM 분리막 품질 검사"
      }
    },
    certifications: {
      eyebrow: "인증 및 준수",
      title: "공급업체 평가용 문서",
      text:
        "사업자 등록 및 인증 문서를 구매자 평가 목적으로 제공할 수 있습니다. 명칭, 번호와 유효기간은 원본 문서로 확인합니다.",
      items: ["사업자 등록 문서", "경영시스템 인증 문서", "제품 또는 기업 인정 문서", "요청에 따른 세부 문서"],
      note: "공급업체 평가 과정에서 원본 문서로 세부 내용을 확인할 수 있습니다."
    },
    why: {
      eyebrow: "Viking AGM을 선택하는 이유",
      title: "글로벌 배터리 기업을 위한 실질적인 제조 파트너",
      items: [
        ["제조 경험", "납축전지용 AGM 분리막 소재에 집중합니다."],
        ["납품 계획", "주문 요구에 따라 생산 및 포장 일정을 협의합니다."],
        ["OEM / 사양 지원", "배터리 종류, 공정과 롤 형태에 따라 협의합니다."],
        ["수출 커뮤니케이션", "해외 구매자를 위한 명확한 기술·상업 대응을 제공합니다."]
      ]
    },
    form: {
      ...baseCopy.en.form,
      eyebrow: "문의",
      title: "연락처를 남겨 주세요",
      text: "연락처만 남겨도 시작할 수 있습니다. 두께, 폭, 수량 및 적용 분야는 후속 협의합니다.",
      hints: ["이메일, WhatsApp 또는 전화번호로 시작", "적합한 사양 검토 지원", "두께, 폭, 수량은 후속 협의"],
      fields: {
        name: "이름",
        contact: "이메일 / WhatsApp / 전화번호",
        company: "회사명",
        interestedProduct: "관심 제품",
        message: "요청사항"
      },
      placeholders: {
        name: "이름",
        contact: "이메일, WhatsApp 또는 전화번호",
        company: "회사명",
        interestedProduct: "AGM 분리막 롤, 시트 또는 미정",
        message: "선택: 배터리 적용 분야, 수량, 샘플 또는 기술 문의"
      },
      submit: "연락처 보내기",
      submitting: "전송 중...",
      success: "감사합니다. AGM 분리막 요구사항 확인을 위해 연락드리겠습니다.",
      required: "이름과 연락처를 입력해 주세요.",
      emailFallback: "이메일 프로그램이 열렸습니다. 준비된 이메일을 전송해 주세요.",
      failure: "현재 요청을 전송할 수 없습니다. 잠시 후 다시 시도하거나 직접 문의해 주세요."
    },
    faq: {
      eyebrow: "자주 묻는 질문",
      title: "AGM 분리막 문의 전 확인 사항",
      items: [
        ["두께나 폭을 맞춤 협의할 수 있나요?", "네. 배터리 설계와 생산 공정에 따라 두께, 폭, 롤 형태 및 시트 크기를 검토할 수 있습니다."],
        ["대량 주문 전에 샘플을 요청할 수 있나요?", "제품 형태, 적용 분야와 기본 사양을 확인한 후 샘플을 협의할 수 있습니다."],
        ["어떤 배터리에 AGM 분리막을 적용할 수 있나요?", "VRLA, UPS, 오토바이, 자동차 시동 및 에너지 저장용 납축전지를 협의할 수 있습니다."],
        ["견적 요청에 필요한 정보는 무엇인가요?", "적용 분야, 롤 또는 시트 형태, 두께, 폭 또는 시트 크기, 예상 수량과 시험 요구사항이 도움이 됩니다."]
      ]
    },
    footer: {
      ...baseCopy.en.footer,
      description: "납축전지 제조업체와 무역 파트너를 위한 AGM 유리섬유 분리막 제조업체.",
      wechat: "공식 WeChat 계정",
      mobile: "모바일 웹사이트",
      columns: {
        "회사": [["제조 소개", "/ko/#company"], ["문의", "/ko/#contact"]],
        "제품": [["AGM 분리막", "/ko/products/agm-separator/"], ["롤 및 시트", "/ko/products/agm-separator/"]],
        "문의": [["샘플 요청", "/ko/request-agm-separator-sample/"], ["기술 문의", "/ko/#contact"], ["영문/중문 기술 자료", "/downloads/viking-agm-technical-capability.pdf"]]
      },
      logo: {
        ...baseCopy.en.footer.logo,
        alt: "Viking Technology 로고"
      },
      qrImages: [
        ["공식 WeChat 계정", "/images/qrcode_for_logo.jpg"],
        ["모바일 웹사이트", "/images/website-logo-180.webp"]
      ]
    }
  },
  ja: {
    ...baseCopy.en,
    nav: {
      company: "会社",
      products: "製品",
      applications: "用途",
      quality: "品質",
      contact: "お問い合わせ"
    },
    language: "日本語",
    hero: {
      ...baseCopy.en.hero,
      badge: "Viking AGM・メーカー",
      title: ["AGMガラス繊維", "セパレーターメーカー"],
      subtitle:
        "鉛蓄電池メーカー向けAGMガラス繊維セパレーターの安定生産と供給に取り組んでいます。",
      quote: "見積り依頼",
      products: "製品を見る",
      proof: ["AGMガラス繊維セパレーター", "工程管理された生産", "輸出供給対応"],
      image: {
        ...baseCopy.en.hero.image,
        alt: "AGMセパレーター生産ライン"
      }
    },
    video: {
      eyebrow: "工場概要",
      title: "1分で見るViking AGM工場",
      text:
        "AGMセパレーターの生産、ロール加工、品質検査、梱包準備を実際の映像でご確認いただけます。",
      duration: "1分工場動画",
      play: "動画を再生",
      close: "動画を閉じる",
      aria: "Viking AGM工場紹介動画を再生"
    },
    stats: [
      { value: "AGM", label: "ガラス繊維セパレーター製造" },
      { value: "OEM", label: "ロール・シート仕様協議" },
      { value: "QC", label: "工程検査・追跡" }
    ],
    company: {
      ...baseCopy.en.company,
      eyebrow: "会社概要",
      title: "湖北省の技術志向AGMセパレーターメーカー",
      text: [
        "湖北維京科技有限公司は2015年12月に設立され、登録資本金は3,000万元です。湖北省鄂州経済技術開発区に約65ムーの生産施設を構え、超微細ガラス繊維セパレーターの研究、製造、販売に取り組んでいます。",
        "主力製品はAGMセパレーターで、年間生産能力は約4,000トンです。複数のAGM生産ラインと工程管理、検査、品質管理体制によりロット供給を支えます。",
        "Viking TechnologyはISO9001:2015品質マネジメントシステム認証を取得しています。製品仕様はお客様の要件と鉛蓄電池用途に応じて協議できます。"
      ],
      imageLabel: "Hubei Viking Technologyの事務所・生産施設",
      image: {
        ...baseCopy.en.company.image,
        alt: "Hubei Viking Technologyの事務所・生産施設"
      },
      cards: [
        ["2015年設立", "登録資本金3,000万元、AGMセパレーター製造に継続して注力。"],
        ["約65ムーの生産用地", "湖北省鄂州経済技術開発区に所在。"],
        ["年間約4,000トン", "複数のAGM生産ラインで安定したロット供給を支援。"],
        ["ISO9001:2015", "サプライヤー評価を支える品質マネジメントシステム。"],
        ["仕様協議生産", "用途に応じて厚さ、幅、製品形状を協議。"]
      ]
    },
    values: {
      ...baseCopy.en.values,
      eyebrow: "製品価値",
      title: "安定したバッテリー性能を支える材料",
      text: "原料から出荷までの管理により、吸液性能、圧縮特性、ロット間の一貫性を確認します。",
      items: [
        ["高い吸液性能", "電解液を素早く吸収し、材料内に比較的均一に保持します。"],
        ["低い電気抵抗", "バッテリーの導電性と性能を支えるよう設計します。"],
        ["安定した厚さ", "厚さ管理は極板組立と圧縮条件の管理に役立ちます。"],
        ["適切な引張強度", "スリット、裁断、組立工程を支えます。"],
        ["ロット一貫性", "量産要求に対応するロット間品質管理を行います。"]
      ],
      images: [
        ["完成セパレーターロール", "バッテリー生産・加工向けに準備したAGMロール。", "/images/viking-finished-separator-roll-900.webp"],
        ["カット済みシート", "サンプル評価と組立確認用の規格シート。", "/images/viking-separator-sheets-900.webp"]
      ]
    },
    applications: {
      eyebrow: "用途",
      title: "主要鉛蓄電池分野向けセパレーター材料",
      items: ["VRLAバッテリー", "UPSバッテリー", "二輪車用バッテリー", "自動車始動用バッテリー", "蓄電システム"]
    },
    factory: {
      ...baseCopy.en.factory,
      eyebrow: "生産能力",
      title: "購買評価に役立つ製造情報",
      text:
        "生産設備、ライン監視、ロール加工能力を通じて、材料の生産、検査、出荷準備をご確認いただけます。",
      items: [
        ["連続ロール生産", "連続材料供給向けの生産ラインを確認できます。"],
        ["ライン監視", "生産設備と工程項目により工程追跡を具体化します。"],
        ["梱包・出荷", "ロール寸法、梱包方法、出荷日程を協議できます。"],
        ["仕様対応", "厚さ、幅、ロール形状、用途要件を確認できます。"]
      ],
      image: {
        ...baseCopy.en.factory.image,
        alt: "AGMセパレーター生産工場"
      }
    },
    process: {
      ...baseCopy.en.process,
      eyebrow: "製造工程",
      title: "原料選定から顧客フォローまで",
      text: "原料選定、パルプ準備、成形、検査、品質分析、顧客フォローをつなぐ製造工程です。",
      steps: ["原料選定", "受入検査", "繊維・水処理", "パルプ準備", "成形・乾燥・結合", "スリット・固定", "品質分析", "出荷", "顧客フォロー"],
      image: {
        ...baseCopy.en.process.image,
        alt: "AGMセパレーター製造工程"
      }
    },
    quality: {
      ...baseCopy.en.quality,
      eyebrow: "品質管理",
      title: "認証、検査、出荷管理",
      text: "認証文書、工程検査、完成品分析、出荷管理、顧客フィードバックを品質管理に含めます。",
      items: ["評価用認証文書", "受入・工程検査", "完成品品質分析", "出荷・顧客フォロー"],
      image: {
        ...baseCopy.en.quality.image,
        alt: "AGMセパレーター品質検査"
      }
    },
    certifications: {
      eyebrow: "認証・コンプライアンス",
      title: "サプライヤー評価用文書",
      text:
        "営業許可・認証文書は購買評価用に提供できます。名称、番号、有効期限は原本で確認します。",
      items: ["営業許可文書", "マネジメントシステム認証", "製品・企業認定文書", "要望に応じた詳細文書"],
      note: "サプライヤー評価時に原本文書で詳細をご確認いただけます。"
    },
    why: {
      eyebrow: "Viking AGMを選ぶ理由",
      title: "海外バッテリー企業のための実務的な製造パートナー",
      items: [
        ["製造経験", "鉛蓄電池用AGMセパレーター材料に注力。"],
        ["納品計画", "注文要件に応じて生産・梱包日程を協議。"],
        ["OEM・仕様対応", "バッテリー種類、工程、ロール形状に応じて協議。"],
        ["輸出コミュニケーション", "海外購買向けに明確な技術・商務対応を提供。"]
      ]
    },
    form: {
      ...baseCopy.en.form,
      eyebrow: "お問い合わせ",
      title: "連絡先をお知らせください",
      text: "連絡先だけでも開始できます。厚さ、幅、数量、用途はその後確認します。",
      hints: ["メール、WhatsApp、電話番号で開始", "適切な仕様確認を支援", "厚さ、幅、数量は後から協議"],
      fields: {
        name: "お名前",
        contact: "メール / WhatsApp / 電話番号",
        company: "会社名",
        interestedProduct: "ご希望の製品",
        message: "ご要望"
      },
      placeholders: {
        name: "お名前",
        contact: "メール、WhatsAppまたは電話番号",
        company: "会社名",
        interestedProduct: "AGMセパレーターのロール、シート、または未定",
        message: "任意：バッテリー用途、数量、サンプル・技術に関するご質問"
      },
      submit: "連絡先を送信",
      submitting: "送信中...",
      success: "ありがとうございます。AGMセパレーター要件の確認のためご連絡します。",
      required: "お名前と連絡先を入力してください。",
      emailFallback: "メールアプリを開きました。作成済みのメールを送信してください。",
      failure: "現在リクエストを送信できません。後ほど再試行するか直接お問い合わせください。"
    },
    faq: {
      eyebrow: "よくある質問",
      title: "AGMセパレーターお問い合わせ前の確認事項",
      items: [
        ["厚さや幅はカスタム対応できますか？", "はい。バッテリー設計と生産工程に応じて厚さ、幅、ロール形状、シート寸法を確認できます。"],
        ["量産前にサンプルを依頼できますか？", "製品形状、用途、基本仕様を確認したうえでサンプルについて協議できます。"],
        ["AGMセパレーターはどの用途に使用できますか？", "VRLA、UPS、二輪車、自動車始動、蓄電用の鉛蓄電池について協議できます。"],
        ["見積りに必要な情報は何ですか？", "用途、ロール・シート形状、厚さ、幅またはシート寸法、予定数量、試験要件があると確認が進みます。"]
      ]
    },
    footer: {
      ...baseCopy.en.footer,
      description: "鉛蓄電池メーカーと商社向けのAGMガラス繊維セパレーター製造会社。",
      wechat: "公式WeChatアカウント",
      mobile: "モバイルサイト",
      columns: {
        "会社": [["製造概要", "/ja/#company"], ["お問い合わせ", "/ja/#contact"]],
        "製品": [["AGMセパレーター", "/ja/products/agm-separator/"], ["ロール・シート", "/ja/products/agm-separator/"]],
        "お問い合わせ": [["サンプル依頼", "/ja/request-agm-separator-sample/"], ["技術相談", "/ja/#contact"], ["英語・中国語技術資料", "/downloads/viking-agm-technical-capability.pdf"]]
      },
      logo: {
        ...baseCopy.en.footer.logo,
        alt: "Viking Technologyロゴ"
      },
      qrImages: [
        ["公式WeChatアカウント", "/images/qrcode_for_logo.jpg"],
        ["モバイルサイト", "/images/website-logo-180.webp"]
      ]
    }
  },
  es: {
    ...baseCopy.en,
    nav: { company: "Empresa", products: "Productos", applications: "Aplicaciones", quality: "Calidad", contact: "Contacto" },
    language: "Español",
    hero: {
      ...baseCopy.en.hero,
      badge: "Viking AGM · Fabricante",
      title: ["Fabricante profesional de", "separadores AGM de fibra de vidrio"],
      subtitle: "Fabricación especializada y suministro estable de separadores AGM de fibra de vidrio para productores de baterías de plomo-ácido.",
      quote: "Solicitar cotización",
      products: "Ver productos",
      proof: ["Separador AGM de fibra de vidrio", "Producción con control de proceso", "Suministro preparado para exportación"],
      image: { ...baseCopy.en.hero.image, alt: "Línea de producción de separadores AGM" }
    },
    video: {
      eyebrow: "Vista general de la fábrica",
      title: "Conozca la fábrica de Viking AGM en 1 minuto",
      text: "Vea la producción de separadores AGM, el manejo de rollos, el control de calidad y la preparación del empaque.",
      duration: "Video de fábrica de 1 minuto",
      play: "Reproducir video",
      close: "Cerrar video",
      aria: "Reproducir el video de la fábrica Viking AGM"
    },
    stats: [
      { value: "AGM", label: "Fabricación de separadores de fibra de vidrio" },
      { value: "OEM", label: "Revisión de especificaciones en rollo y lámina" },
      { value: "QC", label: "Inspección y seguimiento del proceso" }
    ],
    company: {
      ...baseCopy.en.company,
      eyebrow: "Perfil de la empresa",
      title: "Fabricante tecnológico de separadores AGM en Hubei",
      text: [
        "Hubei Viking Technology Co., Ltd. fue fundada en diciembre de 2015 con un capital registrado de 30 millones de RMB. La planta está ubicada en la Zona de Desarrollo Económico y Tecnológico de Ezhou, provincia de Hubei, ocupa aproximadamente 65 mu y se especializa en separadores de fibra de vidrio ultrafina.",
        "La empresa produce principalmente separadores AGM, con una capacidad anual aproximada de 4.000 toneladas. Varias líneas de producción y sistemas de control de proceso, inspección y gestión de calidad respaldan el suministro por lotes.",
        "Viking Technology cuenta con certificación del sistema de gestión de calidad ISO9001:2015. Las especificaciones pueden revisarse según los requisitos del cliente y la aplicación de la batería de plomo-ácido."
      ],
      imageLabel: "Oficinas y planta de Hubei Viking Technology",
      image: { ...baseCopy.en.company.image, alt: "Oficinas y planta de Hubei Viking Technology" },
      cards: [
        ["Fundada en 2015", "Capital registrado de 30 millones de RMB y enfoque continuo en separadores AGM."],
        ["Planta de aproximadamente 65 mu", "Ubicada en la Zona de Desarrollo Económico y Tecnológico de Ezhou, Hubei."],
        ["Capacidad anual aproximada de 4.000 toneladas", "Varias líneas AGM respaldan el suministro estable por lotes."],
        ["Certificación ISO9001:2015", "El sistema de calidad respalda la evaluación de proveedores."],
        ["Producción según especificación", "Espesor, ancho y formato pueden revisarse según la aplicación."]
      ]
    },
    values: {
      ...baseCopy.en.values,
      eyebrow: "Valor del producto",
      title: "Material diseñado para un desempeño estable de la batería",
      text: "El control desde las materias primas hasta la liberación del producto respalda la absorción de ácido, el comportamiento a compresión y la consistencia entre lotes.",
      items: [
        ["Alta absorción", "Absorción rápida del electrolito y retención relativamente uniforme."],
        ["Baja resistencia eléctrica", "Diseñado para apoyar la conducción y el desempeño de la batería."],
        ["Espesor estable", "El control de espesor facilita el ensamble de placas y la compresión."],
        ["Resistencia a la tracción", "Adecuada para corte, conversión y manejo durante el ensamble."],
        ["Calidad consistente", "Control entre lotes para necesidades de producción continua."]
      ],
      images: [
        ["Rollo de separador terminado", "Rollos AGM preparados para producción y conversión de baterías.", "/images/viking-finished-separator-roll-900.webp"],
        ["Láminas de separador", "Láminas precortadas para revisar especificaciones y muestras.", "/images/viking-separator-sheets-900.webp"]
      ]
    },
    applications: {
      eyebrow: "Aplicaciones",
      title: "Material separador para los principales segmentos de baterías de plomo-ácido",
      items: ["Baterías VRLA", "Baterías UPS", "Baterías para motocicleta", "Baterías automotrices", "Sistemas de almacenamiento de energía"]
    },
    factory: {
      ...baseCopy.en.factory,
      eyebrow: "Capacidad de fabricación",
      title: "Evidencia de producción que el comprador puede revisar",
      text: "Los equipos, el control en línea y el manejo de rollos muestran cómo se produce, inspecciona y prepara el material para el envío.",
      items: [
        ["Producción continua en rollo", "Las líneas respaldan conversaciones sobre suministro continuo."],
        ["Control en línea", "Los equipos y registros hacen más concreto el seguimiento del proceso."],
        ["Empaque y envío", "Se pueden revisar tamaño del rollo, empaque y programación de exportación."],
        ["Especificaciones personalizadas", "Se pueden revisar espesor, ancho, formato y requisitos de aplicación."]
      ],
      image: { ...baseCopy.en.factory.image, alt: "Planta de fabricación de separadores AGM" }
    },
    process: {
      ...baseCopy.en.process,
      eyebrow: "Proceso de fabricación",
      title: "Desde la selección de materias primas hasta el seguimiento del cliente",
      text: "El flujo integra materias primas, preparación de fibra, formación, inspección, análisis de calidad y seguimiento.",
      steps: ["Selección de materias primas", "Inspección de entrada", "Tratamiento de fibra y agua", "Preparación de pulpa", "Formación, secado y combinación", "Corte y fijación", "Análisis de calidad", "Liberación del producto", "Seguimiento del cliente"],
      image: { ...baseCopy.en.process.image, alt: "Proceso de fabricación de separadores AGM" }
    },
    quality: {
      ...baseCopy.en.quality,
      eyebrow: "Control de calidad",
      title: "Certificación, inspección y liberación",
      text: "La gestión incluye documentos de calificación, controles de proceso, análisis del producto terminado, liberación y comentarios del cliente.",
      items: ["Documentos disponibles para revisión", "Controles de entrada y proceso", "Análisis de producto terminado", "Liberación y seguimiento"],
      image: { ...baseCopy.en.quality.image, alt: "Inspección de calidad de separadores AGM" }
    },
    certifications: {
      eyebrow: "Certificaciones y cumplimiento",
      title: "Documentación para la evaluación del proveedor",
      text: "La licencia comercial y los certificados pueden proporcionarse para revisión. Los nombres, números y vigencia se confirman con los documentos originales.",
      items: ["Licencia comercial", "Certificados de sistemas de gestión", "Reconocimientos de producto o empresa", "Documentación adicional bajo solicitud"],
      note: "Los documentos originales pueden revisarse durante la evaluación del proveedor."
    },
    why: {
      eyebrow: "Por qué Viking AGM",
      title: "Un socio de fabricación práctico para empresas de baterías",
      items: [
        ["Experiencia de fabricación", "Enfoque en materiales separadores AGM para baterías de plomo-ácido."],
        ["Planificación de entrega", "Producción y empaque coordinados con los requisitos del pedido."],
        ["Soporte OEM y de especificación", "Revisión según tipo de batería, proceso y formato de rollo."],
        ["Comunicación para exportación", "Respuestas técnicas y comerciales claras para compradores internacionales."]
      ]
    },
    form: {
      ...baseCopy.en.form,
      eyebrow: "Consulta",
      title: "Comparta sus datos de contacto",
      text: "Puede comenzar con sus datos de contacto. Después revisaremos espesor, ancho, cantidad y aplicación.",
      hints: ["Correo, WhatsApp o teléfono para comenzar", "Apoyo para confirmar la especificación", "Espesor, ancho y cantidad pueden revisarse después"],
      fields: { name: "Nombre", contact: "Correo / WhatsApp / Teléfono", company: "Empresa", interestedProduct: "Producto de interés", message: "Mensaje" },
      placeholders: { name: "Nombre completo", contact: "Correo, WhatsApp o teléfono", company: "Nombre de la empresa", interestedProduct: "Rollos, láminas o por definir", message: "Opcional: aplicación, cantidad, muestra o consulta técnica" },
      submit: "Enviar contacto",
      submitting: "Enviando...",
      success: "Gracias. Nos comunicaremos para confirmar sus requisitos de separador AGM.",
      required: "Ingrese su nombre y un medio de contacto.",
      emailFallback: "Se abrió su cliente de correo. Envíe el mensaje preparado para completar la consulta.",
      failure: "No fue posible enviar la consulta. Inténtelo nuevamente o contáctenos directamente."
    },
    faq: {
      eyebrow: "Preguntas frecuentes",
      title: "Preguntas antes de solicitar soporte para separadores AGM",
      items: [
        ["¿Pueden personalizar el espesor o el ancho?", "Sí. Se pueden revisar espesor, ancho, formato de rollo y tamaño de lámina según el diseño y el proceso."],
        ["¿Puedo solicitar muestras antes de una compra mayor?", "Las muestras pueden revisarse después de confirmar formato, aplicación y dirección básica de especificación."],
        ["¿Para qué baterías se utilizan los separadores AGM?", "Podemos revisar aplicaciones VRLA, UPS, motocicleta, automóvil y almacenamiento de energía."],
        ["¿Qué información se necesita para cotizar?", "Aplicación, formato, espesor, ancho o tamaño, cantidad estimada y pruebas requeridas ayudan a la revisión."]
      ]
    },
    footer: {
      ...baseCopy.en.footer,
      description: "Fabricante de separadores AGM de fibra de vidrio para productores y socios comerciales de baterías de plomo-ácido.",
      wechat: "Cuenta oficial de WeChat",
      mobile: "Sitio móvil",
      columns: {
        Empresa: [["Fabricación", "/es/#company"], ["Contacto", "/es/#contact"]],
        Productos: [["Separador AGM", "/es/products/agm-separator/"], ["Rollos y láminas", "/es/products/agm-separator/"]],
        Contacto: [["Solicitar muestra", "/es/request-agm-separator-sample/"], ["Consulta técnica", "/es/#contact"], ["Ficha técnica EN/ZH", "/downloads/viking-agm-technical-capability.pdf"]]
      },
      logo: { ...baseCopy.en.footer.logo, alt: "Logotipo de Viking Technology" },
      qrImages: [["Cuenta oficial de WeChat", "/images/qrcode_for_logo.jpg"], ["Sitio móvil", "/images/website-logo-180.webp"]]
    }
  },
  pt: {
    ...baseCopy.en,
    nav: { company: "Empresa", products: "Produtos", applications: "Aplicações", quality: "Qualidade", contact: "Contato" },
    language: "Português (Brasil)",
    hero: {
      ...baseCopy.en.hero,
      badge: "Viking AGM · Fabricante",
      title: ["Fabricante profissional de", "separadores AGM de fibra de vidro"],
      subtitle: "Fabricação especializada e fornecimento estável de separadores AGM de fibra de vidro para produtores de baterias chumbo-ácido.",
      quote: "Solicitar cotação",
      products: "Ver produtos",
      proof: ["Separador AGM de fibra de vidro", "Produção com controle de processo", "Fornecimento preparado para exportação"],
      image: { ...baseCopy.en.hero.image, alt: "Linha de produção de separadores AGM" }
    },
    video: {
      eyebrow: "Visão geral da fábrica",
      title: "Conheça a fábrica da Viking AGM em 1 minuto",
      text: "Veja a produção de separadores AGM, o manuseio de rolos, o controle de qualidade e a preparação da embalagem.",
      duration: "Vídeo de fábrica de 1 minuto",
      play: "Reproduzir vídeo",
      close: "Fechar vídeo",
      aria: "Reproduzir o vídeo da fábrica Viking AGM"
    },
    stats: [
      { value: "AGM", label: "Fabricação de separadores de fibra de vidro" },
      { value: "OEM", label: "Análise de especificações em rolo e folha" },
      { value: "QC", label: "Inspeção e acompanhamento do processo" }
    ],
    company: {
      ...baseCopy.en.company,
      eyebrow: "Perfil da empresa",
      title: "Fabricante de separadores AGM com base tecnológica em Hubei",
      text: [
        "A Hubei Viking Technology Co., Ltd. foi fundada em dezembro de 2015 com capital registrado de RMB 30 milhões. A fábrica fica na Zona de Desenvolvimento Econômico e Tecnológico de Ezhou, província de Hubei, ocupa cerca de 65 mu e se dedica a separadores de fibra de vidro ultrafina.",
        "A empresa produz principalmente separadores AGM, com capacidade anual aproximada de 4.000 toneladas. Várias linhas de produção e sistemas de controle de processo, inspeção e gestão da qualidade apoiam o fornecimento por lotes.",
        "A Viking Technology possui certificação do sistema de gestão da qualidade ISO9001:2015. As especificações podem ser analisadas conforme os requisitos do cliente e a aplicação da bateria chumbo-ácido."
      ],
      imageLabel: "Escritório e fábrica da Hubei Viking Technology",
      image: { ...baseCopy.en.company.image, alt: "Escritório e fábrica da Hubei Viking Technology" },
      cards: [
        ["Fundada em 2015", "Capital registrado de RMB 30 milhões e foco contínuo em separadores AGM."],
        ["Fábrica com cerca de 65 mu", "Localizada na Zona de Desenvolvimento Econômico e Tecnológico de Ezhou, Hubei."],
        ["Capacidade anual aproximada de 4.000 toneladas", "Várias linhas AGM apoiam o fornecimento estável por lotes."],
        ["Certificação ISO9001:2015", "O sistema de qualidade apoia a avaliação de fornecedores."],
        ["Produção conforme especificação", "Espessura, largura e formato podem ser analisados conforme a aplicação."]
      ]
    },
    values: {
      ...baseCopy.en.values,
      eyebrow: "Valor do produto",
      title: "Material desenvolvido para desempenho estável da bateria",
      text: "O controle das matérias-primas à liberação apoia a absorção de ácido, o comportamento sob compressão e a consistência entre lotes.",
      items: [
        ["Alta absorção", "Absorção rápida do eletrólito e retenção relativamente uniforme."],
        ["Baixa resistência elétrica", "Desenvolvido para apoiar a condução e o desempenho da bateria."],
        ["Espessura estável", "O controle de espessura auxilia a montagem das placas e a compressão."],
        ["Resistência à tração", "Adequada para corte, conversão e manuseio durante a montagem."],
        ["Qualidade consistente", "Controle entre lotes para necessidades de produção contínua."]
      ],
      images: [
        ["Rolo de separador acabado", "Rolos AGM preparados para produção e conversão de baterias.", "/images/viking-finished-separator-roll-900.webp"],
        ["Folhas de separador", "Folhas pré-cortadas para análise de especificações e amostras.", "/images/viking-separator-sheets-900.webp"]
      ]
    },
    applications: {
      eyebrow: "Aplicações",
      title: "Material separador para os principais segmentos de baterias chumbo-ácido",
      items: ["Baterias VRLA", "Baterias UPS", "Baterias para motocicletas", "Baterias automotivas", "Sistemas de armazenamento de energia"]
    },
    factory: {
      ...baseCopy.en.factory,
      eyebrow: "Capacidade de fabricação",
      title: "Evidências de produção para análise do comprador",
      text: "Equipamentos, controle em linha e manuseio de rolos mostram como o material é produzido, inspecionado e preparado para envio.",
      items: [
        ["Produção contínua em rolo", "As linhas apoiam conversas sobre fornecimento contínuo."],
        ["Controle em linha", "Equipamentos e registros tornam o acompanhamento mais concreto."],
        ["Embalagem e envio", "Tamanho do rolo, embalagem e programação de exportação podem ser analisados."],
        ["Especificações personalizadas", "Espessura, largura, formato e requisitos de aplicação podem ser analisados."]
      ],
      image: { ...baseCopy.en.factory.image, alt: "Fábrica de separadores AGM" }
    },
    process: {
      ...baseCopy.en.process,
      eyebrow: "Processo de fabricação",
      title: "Da seleção de matérias-primas ao acompanhamento do cliente",
      text: "O fluxo integra matérias-primas, preparação da fibra, formação, inspeção, análise da qualidade e acompanhamento.",
      steps: ["Seleção de matérias-primas", "Inspeção de entrada", "Tratamento de fibra e água", "Preparação da polpa", "Formação, secagem e combinação", "Corte e fixação", "Análise da qualidade", "Liberação do produto", "Acompanhamento do cliente"],
      image: { ...baseCopy.en.process.image, alt: "Processo de fabricação de separadores AGM" }
    },
    quality: {
      ...baseCopy.en.quality,
      eyebrow: "Controle de qualidade",
      title: "Certificação, inspeção e liberação",
      text: "A gestão inclui documentos de qualificação, controles de processo, análise do produto acabado, liberação e retorno do cliente.",
      items: ["Documentos disponíveis para análise", "Controles de entrada e processo", "Análise do produto acabado", "Liberação e acompanhamento"],
      image: { ...baseCopy.en.quality.image, alt: "Inspeção de qualidade de separadores AGM" }
    },
    certifications: {
      eyebrow: "Certificações e conformidade",
      title: "Documentação para avaliação do fornecedor",
      text: "A licença comercial e os certificados podem ser fornecidos para análise. Nomes, números e validade são confirmados nos documentos originais.",
      items: ["Licença comercial", "Certificados de sistemas de gestão", "Reconhecimentos de produto ou empresa", "Documentação adicional sob solicitação"],
      note: "Os documentos originais podem ser analisados durante a avaliação do fornecedor."
    },
    why: {
      eyebrow: "Por que escolher a Viking AGM",
      title: "Um parceiro de fabricação prático para empresas de baterias",
      items: [
        ["Experiência de fabricação", "Foco em materiais separadores AGM para baterias chumbo-ácido."],
        ["Planejamento de entrega", "Produção e embalagem alinhadas aos requisitos do pedido."],
        ["Suporte OEM e de especificação", "Análise conforme tipo de bateria, processo e formato do rolo."],
        ["Comunicação para exportação", "Respostas técnicas e comerciais claras para compradores internacionais."]
      ]
    },
    form: {
      ...baseCopy.en.form,
      eyebrow: "Consulta",
      title: "Compartilhe seus dados de contato",
      text: "Você pode começar pelos dados de contato. Depois analisaremos espessura, largura, quantidade e aplicação.",
      hints: ["E-mail, WhatsApp ou telefone para começar", "Apoio para confirmar a especificação", "Espessura, largura e quantidade podem ser analisadas depois"],
      fields: { name: "Nome", contact: "E-mail / WhatsApp / Telefone", company: "Empresa", interestedProduct: "Produto de interesse", message: "Mensagem" },
      placeholders: { name: "Nome completo", contact: "E-mail, WhatsApp ou telefone", company: "Nome da empresa", interestedProduct: "Rolos, folhas ou a definir", message: "Opcional: aplicação, quantidade, amostra ou dúvida técnica" },
      submit: "Enviar contato",
      submitting: "Enviando...",
      success: "Obrigado. Entraremos em contato para confirmar os requisitos do separador AGM.",
      required: "Informe seu nome e um meio de contato.",
      emailFallback: "Seu cliente de e-mail foi aberto. Envie a mensagem preparada para concluir a consulta.",
      failure: "Não foi possível enviar a consulta. Tente novamente ou fale conosco diretamente."
    },
    faq: {
      eyebrow: "Perguntas frequentes",
      title: "Dúvidas antes de solicitar suporte para separadores AGM",
      items: [
        ["É possível personalizar espessura ou largura?", "Sim. Espessura, largura, formato do rolo e tamanho da folha podem ser analisados conforme o projeto e o processo."],
        ["Posso solicitar amostras antes de uma compra maior?", "As amostras podem ser analisadas após confirmar formato, aplicação e direção básica da especificação."],
        ["Em quais baterias os separadores AGM são utilizados?", "Podemos analisar aplicações VRLA, UPS, motocicleta, automotiva e armazenamento de energia."],
        ["Quais informações são necessárias para cotação?", "Aplicação, formato, espessura, largura ou tamanho, quantidade estimada e testes necessários ajudam na análise."]
      ]
    },
    footer: {
      ...baseCopy.en.footer,
      description: "Fabricante de separadores AGM de fibra de vidro para produtores e parceiros comerciais de baterias chumbo-ácido.",
      wechat: "Conta oficial no WeChat",
      mobile: "Site móvel",
      columns: {
        Empresa: [["Fabricação", "/pt/#company"], ["Contato", "/pt/#contact"]],
        Produtos: [["Separador AGM", "/pt/products/agm-separator/"], ["Rolos e folhas", "/pt/products/agm-separator/"]],
        Contato: [["Solicitar amostra", "/pt/request-agm-separator-sample/"], ["Consulta técnica", "/pt/#contact"], ["Material técnico EN/ZH", "/downloads/viking-agm-technical-capability.pdf"]]
      },
      logo: { ...baseCopy.en.footer.logo, alt: "Logotipo da Viking Technology" },
      qrImages: [["Conta oficial no WeChat", "/images/qrcode_for_logo.jpg"], ["Site móvel", "/images/website-logo-180.webp"]]
    }
  },
  ru: {
    ...baseCopy.en,
    nav: { company: "Компания", products: "Продукция", applications: "Применение", quality: "Качество", contact: "Контакты" },
    language: "Русский",
    hero: {
      ...baseCopy.en.hero,
      badge: "Viking AGM · Производитель",
      title: ["Профессиональный производитель", "стекловолоконных AGM-сепараторов"],
      subtitle: "Специализированное производство и стабильные поставки AGM-сепараторов для производителей свинцово-кислотных аккумуляторов.",
      quote: "Запросить предложение",
      products: "Смотреть продукцию",
      proof: ["Стекловолоконный AGM-сепаратор", "Контролируемое производство", "Готовность к экспортным поставкам"],
      image: { ...baseCopy.en.hero.image, alt: "Линия производства AGM-сепараторов" }
    },
    video: {
      eyebrow: "Обзор завода",
      title: "Познакомьтесь с заводом Viking AGM за 1 минуту",
      text: "Производство AGM-сепараторов, работа с рулонами, контроль качества и подготовка упаковки.",
      duration: "Видео о заводе, 1 минута",
      play: "Смотреть видео",
      close: "Закрыть видео",
      aria: "Смотреть видео о заводе Viking AGM"
    },
    stats: [
      { value: "AGM", label: "Производство стекловолоконных сепараторов" },
      { value: "OEM", label: "Согласование рулонных и листовых спецификаций" },
      { value: "QC", label: "Контроль и отслеживание процесса" }
    ],
    company: {
      ...baseCopy.en.company,
      eyebrow: "О компании",
      title: "Технологичный производитель AGM-сепараторов в провинции Хубэй",
      text: [
        "Компания Hubei Viking Technology Co., Ltd. основана в декабре 2015 года с уставным капиталом 30 млн юаней. Завод расположен в зоне экономического и технологического развития Эчжоу, провинция Хубэй, занимает около 65 му и специализируется на сепараторах из ультратонкого стекловолокна.",
        "Основная продукция — AGM-сепараторы, годовая мощность составляет около 4 000 тонн. Несколько производственных линий и системы контроля процесса, инспекции и качества поддерживают серийные поставки.",
        "Viking Technology сертифицирована по системе менеджмента качества ISO9001:2015. Характеристики продукции согласуются с требованиями заказчика и областью применения свинцово-кислотного аккумулятора."
      ],
      imageLabel: "Офис и производственная база Hubei Viking Technology",
      image: { ...baseCopy.en.company.image, alt: "Офис и производственная база Hubei Viking Technology" },
      cards: [
        ["Основана в 2015 году", "Уставный капитал 30 млн юаней и постоянная специализация на AGM-сепараторах."],
        ["Площадка около 65 му", "Зона экономического и технологического развития Эчжоу, Хубэй."],
        ["Около 4 000 тонн в год", "Несколько линий AGM поддерживают стабильные серийные поставки."],
        ["Сертификация ISO9001:2015", "Система качества поддерживает аудит поставщика."],
        ["Производство по спецификации", "Толщина, ширина и формат согласуются с учетом применения."]
      ]
    },
    values: {
      ...baseCopy.en.values,
      eyebrow: "Ценность продукции",
      title: "Материал для стабильной работы аккумулятора",
      text: "Контроль от сырья до выпуска поддерживает впитывание кислоты, поведение при сжатии и стабильность между партиями.",
      items: [
        ["Высокое впитывание", "Быстрое впитывание электролита и относительно равномерное удержание."],
        ["Низкое электрическое сопротивление", "Разработан для поддержки проводимости и работы аккумулятора."],
        ["Стабильная толщина", "Контроль толщины помогает сборке пластин и управлению сжатием."],
        ["Прочность при растяжении", "Подходит для резки, конвертинга и операций сборки."],
        ["Стабильное качество", "Межпартийный контроль для серийного производства."]
      ],
      images: [
        ["Готовый рулон сепаратора", "Рулоны AGM для производства и дальнейшей обработки.", "/images/viking-finished-separator-roll-900.webp"],
        ["Листы сепаратора", "Нарезанные листы для проверки спецификации и образца.", "/images/viking-separator-sheets-900.webp"]
      ]
    },
    applications: {
      eyebrow: "Применение",
      title: "Материал для основных сегментов свинцово-кислотных аккумуляторов",
      items: ["Аккумуляторы VRLA", "Аккумуляторы ИБП", "Мотоциклетные аккумуляторы", "Автомобильные аккумуляторы", "Системы накопления энергии"]
    },
    factory: {
      ...baseCopy.en.factory,
      eyebrow: "Производственные возможности",
      title: "Производственные подтверждения для закупщика",
      text: "Оборудование, контроль на линии и работа с рулонами показывают, как материал производится, проверяется и готовится к отгрузке.",
      items: [
        ["Непрерывное рулонное производство", "Линии поддерживают обсуждение непрерывных поставок."],
        ["Контроль на линии", "Оборудование и записи делают отслеживание процесса предметным."],
        ["Упаковка и отгрузка", "Размер рулона, упаковка и график экспорта могут быть согласованы."],
        ["Индивидуальные спецификации", "Толщина, ширина, формат и требования применения могут быть согласованы."]
      ],
      image: { ...baseCopy.en.factory.image, alt: "Производство AGM-сепараторов" }
    },
    process: {
      ...baseCopy.en.process,
      eyebrow: "Производственный процесс",
      title: "От выбора сырья до сопровождения заказчика",
      text: "Процесс объединяет выбор сырья, подготовку волокна, формование, контроль, анализ качества и сопровождение.",
      steps: ["Выбор сырья", "Входной контроль", "Обработка волокна и воды", "Подготовка массы", "Формование, сушка и соединение", "Резка и фиксация", "Анализ качества", "Выпуск продукции", "Сопровождение заказчика"],
      image: { ...baseCopy.en.process.image, alt: "Процесс производства AGM-сепараторов" }
    },
    quality: {
      ...baseCopy.en.quality,
      eyebrow: "Контроль качества",
      title: "Сертификация, проверка и выпуск",
      text: "Управление включает квалификационные документы, контроль процесса, анализ готовой продукции, выпуск и обратную связь.",
      items: ["Документы для проверки", "Входной и процессный контроль", "Анализ готовой продукции", "Выпуск и сопровождение"],
      image: { ...baseCopy.en.quality.image, alt: "Контроль качества AGM-сепараторов" }
    },
    certifications: {
      eyebrow: "Сертификация и соответствие",
      title: "Документы для оценки поставщика",
      text: "Регистрационные и сертификационные документы предоставляются для проверки. Названия, номера и сроки подтверждаются оригиналами.",
      items: ["Регистрационные документы", "Сертификаты систем менеджмента", "Документы о признании продукции или компании", "Дополнительные документы по запросу"],
      note: "Оригиналы документов доступны для проверки в ходе аудита поставщика."
    },
    why: {
      eyebrow: "Почему Viking AGM",
      title: "Практичный производственный партнер для аккумуляторных компаний",
      items: [
        ["Производственный опыт", "Специализация на AGM-сепараторах для свинцово-кислотных аккумуляторов."],
        ["Планирование поставок", "Производство и упаковка согласуются с требованиями заказа."],
        ["Поддержка OEM и спецификаций", "Согласование по типу аккумулятора, процессу и формату рулона."],
        ["Экспортная коммуникация", "Понятные технические и коммерческие ответы международным закупщикам."]
      ]
    },
    form: {
      ...baseCopy.en.form,
      eyebrow: "Запрос",
      title: "Оставьте контактные данные",
      text: "Для начала достаточно контакта. Толщину, ширину, количество и применение мы уточним далее.",
      hints: ["Достаточно электронной почты, WhatsApp или телефона", "Поможем проверить подходящую спецификацию", "Толщину, ширину и количество можно согласовать позже"],
      fields: { name: "Имя", contact: "E-mail / WhatsApp / Телефон", company: "Компания", interestedProduct: "Интересующая продукция", message: "Сообщение" },
      placeholders: { name: "Полное имя", contact: "E-mail, WhatsApp или телефон", company: "Название компании", interestedProduct: "Рулоны, листы или пока не определено", message: "Необязательно: применение, количество, образец или технический вопрос" },
      submit: "Отправить контакт",
      submitting: "Отправка...",
      success: "Спасибо. Мы свяжемся с вами для уточнения требований к AGM-сепаратору.",
      required: "Укажите имя и контактные данные.",
      emailFallback: "Открыт почтовый клиент. Отправьте подготовленное письмо для завершения запроса.",
      failure: "Не удалось отправить запрос. Повторите попытку или свяжитесь с нами напрямую."
    },
    faq: {
      eyebrow: "Частые вопросы",
      title: "Вопросы перед запросом AGM-сепаратора",
      items: [
        ["Можно ли согласовать индивидуальную толщину или ширину?", "Да. Толщина, ширина, формат рулона и размер листа рассматриваются с учетом конструкции и процесса."],
        ["Можно ли запросить образцы до крупного заказа?", "Образцы обсуждаются после подтверждения формата, применения и базового направления спецификации."],
        ["Для каких аккумуляторов применяются AGM-сепараторы?", "Мы рассматриваем VRLA, ИБП, мотоциклетные, автомобильные и накопительные применения."],
        ["Какие данные нужны для предложения?", "Применение, формат, толщина, ширина или размер, предполагаемое количество и испытания помогают проверке."]
      ]
    },
    footer: {
      ...baseCopy.en.footer,
      description: "Производитель стекловолоконных AGM-сепараторов для предприятий и торговых партнеров в отрасли свинцово-кислотных аккумуляторов.",
      wechat: "Официальный WeChat",
      mobile: "Мобильный сайт",
      columns: {
        Компания: [["Производство", "/ru/#company"], ["Контакты", "/ru/#contact"]],
        Продукция: [["AGM-сепаратор", "/ru/products/agm-separator/"], ["Рулоны и листы", "/ru/products/agm-separator/"]],
        Контакты: [["Запросить образец", "/ru/request-agm-separator-sample/"], ["Технический запрос", "/ru/#contact"], ["Технический обзор EN/ZH", "/downloads/viking-agm-technical-capability.pdf"]]
      },
      logo: { ...baseCopy.en.footer.logo, alt: "Логотип Viking Technology" },
      qrImages: [["Официальный WeChat", "/images/qrcode_for_logo.jpg"], ["Мобильный сайт", "/images/website-logo-180.webp"]]
    }
  }
} as const;

export type HomeCopy = typeof baseCopy.en;

export function VikingHome({ initialLang }: { initialLang: SiteLocale }) {
  const t = homeContent(initialLang, copy[initialLang]) as HomeCopy;
  return <VikingHomeClient initialLang={initialLang} t={t} />;
}
