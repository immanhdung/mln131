/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ConceptDetail {
  id: string;
  title: string;
  content: string;
  badge: string;
}

export interface PoliticalBlock {
  id: string;
  title: string;
  subtitle: string;
  content: string;
  details: string[];
  icon: string;
}

export interface EconomicPoint {
  id: string;
  title: string;
  percentage: number;
  description: string;
  details: string[];
}

export interface Quote {
  id: string;
  text: string;
  author: string;
  context: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const CONCEPT_DATA: ConceptDetail[] = [
  {
    id: "definition",
    badge: "Định nghĩa cốt lõi",
    title: "Khái niệm Liên minh Giai cấp, Tầng lớp",
    content: "Là sự liên kết, hợp tác, hỗ trợ nhau giữa các giai cấp, tầng lớp xã hội nhằm thực hiện nhu cầu và lợi ích của các chủ thể trong khối liên minh, đồng thời tạo động lực thực hiện thắng lợi mục tiêu của chủ nghĩa xã hội."
  },
  {
    id: "subjects",
    badge: "Chủ thể hợp tác",
    title: "Thành phần cơ bản",
    content: "Khối liên minh nòng cốt bao gồm Giai cấp Công nhân (lực lượng lãnh đạo), Giai cấp Nông dân (người bạn đồng hành chiến lược), và Tầng lớp Trí thức cùng các lực lượng lao động khác."
  },
  {
    id: "goal",
    badge: "Mục tiêu tối thượng",
    title: "Chung sức dựng xây xã hội mới",
    content: "Vừa nhằm hoàn thành cuộc cách mạng xã hội chủ nghĩa, giải phóng lực lượng sản xuất, vừa xây dựng một nền kinh tế kết hợp công nông nghiệp và khoa học hiện đại, hướng tới xã hội không còn bóc lột."
  }
];

export const POLITICAL_DATA: PoliticalBlock[] = [
  {
    id: "role-alliance",
    title: "Vai trò liên minh Công - Nông - Trí thức",
    subtitle: "Nền tảng của chính quyền nhân dân",
    content: "Khối liên minh là cơ sở để xây dựng Nhà nước chuyên chính vô sản vững mạnh, thể hiện quyền lực tối cao của nhân dân dưới sự dẫn dắt của liên minh trực tiếp sản xuất vật chất.",
    details: [
      "Tập hợp lực lượng đông đảo nhất của xã hội (hơn 90% dân số)",
      "Củng cố khối đại đoàn kết toàn dân tộc vững chắc",
      "Triệt tiêu thế lực áp bức cũ, bảo vệ vững chắc thành quả cách mạng"
    ],
    icon: "ShieldAlert"
  },
  {
    id: "party-leadership",
    title: "Vai trò lãnh đạo của Đảng Cộng sản",
    subtitle: "Hạt nhân chính trị tối cao",
    content: "Giai cấp công nhân chỉ thực hiện được vai trò lãnh đạo liên minh thông qua đội tiên phong của mình là Đảng Cộng sản. Không có Đảng dẫn đường, liên minh sẽ tự phát và tan rã.",
    details: [
      "Định ra đường lối chính trị nhất quán, hài hoà lợi ích các tầng lớp",
      "Giáo dực ý thức chính trị xã hội chủ nghĩa cho nông dân và trí thức",
      "Ngăn ngừa sự suy thoái chính trị và sự chia rẽ từ kẻ thù"
    ],
    icon: "Milestone"
  },
  {
    id: "lenin-concept",
    title: "Quan điểm đỉnh cao của V.I. Lênin",
    subtitle: "Nguyên tắc cách mạng tối cao",
    content: "V.I. Lênin coi liên minh giai cấp là 'nguyên tắc tối cao của chuyên chính vô sản'. Thiếu đi liên minh này, chính quyền của công nhân không thể đứng vững trước các thế lực thù địch.",
    details: [
      "Xác định nông dân là đồng minh tự nhiên và trung thành nhất của công nhân",
      "Khẳng định chính quyền vô sản thực chất là một dạng liên minh đặc biệt",
      "Nhấn mạnh sự đồng lòng là bí quyết chiến thắng chủ nghĩa tư bản"
    ],
    icon: "BookOpen"
  },
  {
    id: "building-socialism",
    title: "Ý nghĩa trong xây dựng Tổ quốc",
    subtitle: "Cầu nối giữa lý tưởng và hiện thực",
    content: "Liên minh dưới góc chính trị là bàn đạp cốt lõi để xây dựng nền dân chủ xã hội chủ nghĩa, nơi tất cả người lao động là người làm chủ thực sự của cuộc sống và quốc gia.",
    details: [
      "Bảo đảm sức mạnh hệ thống chính trị vững từ cơ sở",
      "Tăng cường sự đồng thuận xã hội, ổn định phục vụ phát triển",
      "Kiêu hãnh khẳng định sức mạnh đại đoàn kết toàn dân"
    ],
    icon: "Sparkles"
  }
];

export const ECONOMIC_DATA: EconomicPoint[] = [
  {
    id: "decisive-factor",
    title: "Nhân tố quyết định thắng lợi",
    percentage: 95,
    description: "Liên minh kinh tế là nội dung quan trọng nhất, mang tính quyết định bền vững đối với thắng lợi của chủ nghĩa xã hội. Nó đáp ứng trực tiếp lợi ích thiết thực của các giai cấp.",
    details: [
      "Sản xuất vật chất là gốc rễ của sự tồn tại và phát triển xã hội",
      "Công nghiệp và nông nghiệp là hai chân của nền kinh tế quốc gia",
      "Lợi ích kinh tế là chất keo kết dính tự nhiên, bền chặt nhất"
    ]
  },
  {
    id: "eco-integration",
    title: "Liên kết lĩnh vực & Cơ cấu cơ bản",
    percentage: 88,
    description: "Gắn kết chặt chẽ nông nghiệp, công nghiệp, dịch vụ và khoa học công nghệ vào một thể thống nhất, bẻ gãy mọi sự chia cắt cục bộ giữa thành thị và nông thôn.",
    details: [
      "Công nghiệp cung cấp tư liệu sản xuất và hàng tiêu dùng cho nông thôn",
      "Nông nghiệp cung cấp lương thực và nguyên liệu cho công nghiệp",
      "Thương nghiệp kết nối giao thương thông suốt, xóa bỏ rào cản địa lý"
    ]
  },
  {
    id: "modernization",
    title: "Công nghiệp hóa & Công nghệ nghệ thuât",
    percentage: 90,
    description: "Chuyển từ sản xuất nhỏ lên sản xuất lớn hiện đại dựa trên công nghiệp hóa, hiện đại hóa và ứng dụng sâu rộng thành tựu khoa học kỹ thuật số.",
    details: [
      "Giai cấp công nhân lãnh đạo phát triển lực lượng sản xuất tiên tiến",
      "Trí thức đóng vai trò then chốt trong chuyển giao và phát minh",
      "Nông dân áp dụng nông nghiệp công nghệ cao tăng năng suất vượt bậc"
    ]
  },
  {
    id: "interest-relations",
    title: "Quan hệ lợi ích & Giải quyết mâu thuẫn",
    percentage: 85,
    description: "Giải quyết mâu thuẫn về lợi ích thông qua chính sách kinh tế hợp lý, công bằng, hài hòa giữa nhà nước - tập thể - cá nhân và công nhân - nông dân - trí thức.",
    details: [
      "Hài hòa lợi ích là động lực trực tiếp thúc đẩy phát triển kinh tế",
      "Sửa đổi các chính sách không phù hợp với phân bổ thị trường",
      "Tăng cường phúc lợi, ưu tiên phát triển vùng khó khăn"
    ]
  }
];

export const QUOTES_DATA: Quote[] = [
  {
    id: "q1",
    text: "Trước sự liên minh của các đại biểu khoa học, giai cấp vô sản và giới kỹ thuật, không một thế lực đen tối nào đứng vững được; không một sự liên minh nào của các lực lượng tự nhiên độc hại lại không bị triệt tiêu.",
    author: "V.I. Lênin",
    context: "Trích Toàn tập, bàn về sự đồng hành vĩ đại của Trí thức và Công nhân"
  },
  {
    id: "q2",
    text: "Chuyên chính vô sản là một hình thức đặc biệt của liên minh giai cấp giữa giai cấp vô sản, đội tiên phong của những người lao động, với đông đảo những tầng lớp lao động không phải vô sản (tiểu tư sản, nông dân, trí thức...).",
    author: "V.I. Lênin",
    context: "Trích tác phẩm viết về nhà nước và cách mạng"
  },
  {
    id: "q3",
    text: "Nguyên tắc tối cao của chuyên chính vô sản là duy trì khối liên minh giữa giai cấp vô sản và nông dân để giai cấp vô sản có thể giữ được vai trò lãnh đạo và chính quyền nhà nước.",
    author: "V.I. Lênin",
    context: "Phát biểu tại Đại hội III Quốc tế Cộng sản"
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Giai cấp nào giữ vai trò lãnh đạo khối liên minh trong thời kỳ quá độ lên chủ nghĩa xã hội?",
    options: [
      "A. Giai cấp nông dân dũng cảm",
      "B. Tầng lớp nhân sĩ yêu nước",
      "C. Giai cấp công nhân thông qua Đảng Cộng sản",
      "D. Tầng lớp trí thức và giới công nghệ cao"
    ],
    correctIndex: 2,
    explanation: "Giai cấp công nhân giữ vai trò lãnh đạo liên minh thông qua chính đảng của mình là Đảng Cộng sản để định hướng khối liên minh đi lên đúng quý đạo XHCN."
  },
  {
    id: 2,
    question: "Xét dưới góc độ nào, liên minh giai cấp là nội dung quan trọng nhất, quyết định trực tiếp tới thắng lợi bền vững của chủ nghĩa xã hội?",
    options: [
      "A. Góc độ Chính trị - Xã hội",
      "B. Góc độ Kinh tế - Thực tiễn sản xuất",
      "C. Góc độ Tư tưởng - Văn hóa",
      "D. Góc độ Quân sự - Quốc phòng"
    ],
    correctIndex: 1,
    explanation: "Xét từ góc độ kinh tế, liên minh là nhân tố quyết định việc xây dựng lực lượng sản xuất mới, công nghiệp hóa, hiện đại hóa, thỏa mãn nhu cầu vật chất lâu dài của nhân dân lao động."
  },
  {
    id: 3,
    question: "Ai là tác giả của khẳng định nổi tiếng: 'Nguyên tắc tối cao của chuyên chính vô sản là giữ vững khối liên minh giữa giai cấp vô sản và nông dân'?",
    options: [
      "A. Karl Marx",
      "B. Friedrich Engels",
      "C. V.I. Lênin",
      "D. Hồ Chí Minh"
    ],
    correctIndex: 2,
    explanation: "Chính V.I. Lênin là người làm sâu sắc lý luận về liên minh và khẳng định đây là nguyên tắc tối cao cấu thành chính quyền vô sản vững mạnh."
  },
  {
    id: 4,
    question: "Trong khối liên minh, tầng lớp trí thức có vai trò đặc sắc gì?",
    options: [
      "A. Là lực lượng sản xuất lương thực trực tiếp cho đời sống xã hội",
      "B. Là hạt nhân chính trị ban hành toàn bộ các bộ luật xã hội",
      "C. Là lực lượng sáng tạo, nghiên cứu, chuyển giao khoa học - công nghệ tiên tiến",
      "D. Là tổ chức tài phiệt hỗ trợ nguồn vốn đầu tư công"
    ],
    correctIndex: 2,
    explanation: "Trong thời đại cách mạng khoa học công nghệ, tầng lớp trí thức đóng vai trò chuyển giao phát minh, định hướng đổi mới sáng tạo, làm cầu nối nâng tầm chất lượng cho giai cấp công nhân và nông dân."
  },
  {
    id: 5,
    question: "Mục tiêu căn bản của liên minh giai cấp chủ nghĩa xã hội hướng tới việc giải quyết vấn đề cốt lõi nhất nào?",
    options: [
      "A. Thống nhất hóa toàn bộ tư sản cá nhân",
      "B. Xóa bỏ ranh giới giai cấp, xây dựng xã hội hòa bình thịnh vượng, phát triển toàn diện nhân loại",
      "C. Tập trung nguồn lực để cạnh tranh thương mại với khối tư bản chủ nghĩa",
      "D. Cấp phát ruộng đất miễn phí hoàn toàn cho mọi công dân"
    ],
    correctIndex: 1,
    explanation: "Mục tiêu lâu dài của liên minh trong thời kỳ quá độ là từng bước xóa bỏ sự phân chia giai cấp, tạo dựng xã hội thuần nhất dân chủ, tự do, phồn vinh cho đại chúng lao động."
  }
];
