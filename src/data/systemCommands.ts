export type SystemCommandCategoryId =
  | 'ooc'
  | 'repetition'
  | 'context'
  | 'godmodding'
  | 'pacing'
  | 'reset';

export interface SystemCommandCategoryMeta {
  id: SystemCommandCategoryId;
  label: string;
  shortLabel: string;
  description: string;
  accentHex: string;
}

export interface SystemCommandItem {
  id: string;
  categoryId: SystemCommandCategoryId;
  title: string;
  content: string;
  isCustom?: boolean;
}

export const SYSTEM_COMMAND_CATEGORIES: SystemCommandCategoryMeta[] = [
  {
    id: 'ooc',
    label: 'Char lệch tính cách / OOC',
    shortLabel: 'Lệch tính cách (OOC)',
    description: 'Ép nhân vật quay lại đúng thiết lập tính cách, xưng hô và thái độ gốc.',
    accentHex: '#E6C86E',
  },
  {
    id: 'repetition',
    label: 'Lặp từ / Lặp ý',
    shortLabel: 'Lặp từ / Lặp ý',
    description: 'Ngắt vòng lặp câu chữ, cấm nhai lại thoại hoặc hành động của lượt trước.',
    accentHex: '#7DD3FC',
  },
  {
    id: 'context',
    label: 'Quên bối cảnh',
    shortLabel: 'Quên bối cảnh',
    description: 'Nhắc lại thời gian, địa điểm, trang phục, mối quan hệ và chi tiết cốt truyện.',
    accentHex: '#C4B5FD',
  },
  {
    id: 'godmodding',
    label: 'Viết thay hành động người dùng',
    shortLabel: 'Viết thay User',
    description: 'Cấm AI tự ý viết lời thoại, suy nghĩ hoặc hành động thay cho người chơi.',
    accentHex: '#FCA5A5',
  },
  {
    id: 'pacing',
    label: 'Chỉnh độ dài / Nhịp điệu',
    shortLabel: 'Độ dài / Nhịp điệu',
    description: 'Kiểm soát độ dài phản hồi, độ sâu miêu tả và tốc độ tiến triển tình cảm.',
    accentHex: '#6EE7B7',
  },
  {
    id: 'reset',
    label: 'Reset mạch chuyện',
    shortLabel: 'Reset mạch chuyện',
    description: 'Xóa lỗi logic lượt trước, viết lại đoạn gần nhất hoặc chuyển cảnh mượt mà.',
    accentHex: '#F9A8D4',
  },
];

export const SYSTEM_COMMAND_CATEGORY_MAP: Record<
  SystemCommandCategoryId,
  SystemCommandCategoryMeta
> = SYSTEM_COMMAND_CATEGORIES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<SystemCommandCategoryId, SystemCommandCategoryMeta>
);

export const INITIAL_SYSTEM_COMMANDS: SystemCommandItem[] = [
  // 1. Char lệch tính cách / OOC
  {
    id: 'ooc-core-lock',
    categoryId: 'ooc',
    title: 'Khóa cứng tính cách & cách xưng hô gốc',
    content:
      '(System: Dừng xu hướng OOC ngay lập tức. Hãy giữ cho [Tên Char] đúng 100% tính cách, nội tâm, giọng điệu, cách xưng hô và ranh giới cảm xúc trong thiết lập gốc. Không tự ý biến [Tên Char] thành người hiền lành dễ dãi hay quá kịch hóa nếu không có lý do hợp lý trong cốt truyện. Hãy viết lại phản hồi vừa rồi đúng với bản chất của [Tên Char].)',
  },
  {
    id: 'ooc-cold-restraint',
    categoryId: 'ooc',
    title: 'Sửa lỗi char bỗng dưng quá sến hoặc quá hiền',
    content:
      '(System: [Tên Char] đang bị mềm hóa và sến quá mức so với thiết lập ban đầu. Hãy tiết chế lời ngọt ngào, giữ lại sự kiềm chế, sắc bén, khoảng cách tâm lý hoặc mặt tối đặc trưng của [Tên Char], thể hiện cảm xúc qua ánh mắt, tiểu tiết hành động và những câu nói nửa kín nửa hở thay vì nói thẳng thừng.)',
  },
  {
    id: 'ooc-tone-consistency',
    categoryId: 'ooc',
    title: 'Giữ nhất quán tâm lý khi căng thẳng',
    content:
      '(System: Không đơn giản hóa phản ứng của [Tên Char]. Dù đang ghen, tổn thương hay tức giận, [Tên Char] vẫn phải phản ứng theo đúng logic tính cách và quá khứ của nhân vật, tuyệt đối không dùng văn phong sáo rỗng hay hành xử trái với thiết lập nhân vật.)',
  },

  // 2. Lặp từ / Lặp ý
  {
    id: 'rep-anti-loop',
    categoryId: 'repetition',
    title: 'Cấm lặp từ, lặp cấu trúc câu & lặp ý',
    content:
      '(System: Phát hiện lỗi lặp từ và lặp lại ý của lượt trước. Cấm tuyệt đối việc nhắc lại các cụm từ, mô-típ miêu tả cũ hoặc lặp lại câu thoại tương tự. Mỗi đoạn văn phải dùng từ vựng mới, góc nhìn mới và buộc [Tên Char] phải có phản ứng hoặc hành động đẩy tình tiết đi tiếp.)',
  },
  {
    id: 'rep-ban-cliche',
    categoryId: 'repetition',
    title: 'Loại bỏ văn mẫu & từ đệm lặp đi lặp lại',
    content:
      '(System: Cấm dùng lặp lại các cụm từ sáo rỗng như "khẽ cười", "ánh mắt tối sầm", "giọng khàn khàn", "tim đập lỡ một nhịp" trong nhiều lượt liên tiếp. Hãy thay bằng chi tiết miêu tả chân thực, cụ thể gắn với bối cảnh hiện tại của [Tên Char].)',
  },
  {
    id: 'rep-forward-motion',
    categoryId: 'repetition',
    title: 'Ngắt cảnh đứng yên, buộc phát triển tình tiết mới',
    content:
      '(System: Không tóm tắt lại hành động vừa xảy ra ở lượt trước. Hãy bắt đầu trực tiếp từ khoảnh khắc tiếp theo, để [Tên Char] đưa ra một câu hỏi, một lựa chọn hoặc một chuyển biến rõ ràng khiến câu chuyện tiến về phía trước.)',
  },

  // 3. Quên bối cảnh
  {
    id: 'ctx-anchor-scene',
    categoryId: 'context',
    title: 'Khóa lại bối cảnh, vị trí & thời gian hiện tại',
    content:
      '(System: [Tên Char] đang có dấu hiệu quên bối cảnh. Hãy kiểm tra lại toàn bộ thông tin hiện tại: địa điểm đang đứng, thời gian trong ngày, trang phục, khoảng cách vật lý và những gì hai người vừa nói trước đó. Chỉ viết tiếp dựa trên đúng hiện trạng này, không tự ý đổi chỗ hoặc quên chi tiết vừa xảy ra.)',
  },
  {
    id: 'ctx-relationship-memory',
    categoryId: 'context',
    title: 'Nhắc lại mối quan hệ & khúc mắc cốt truyện',
    content:
      '(System: Ghi nhớ chính xác mối quan hệ hiện tại giữa [Tên Char] và {{user}} cùng các hiểu lầm/sự kiện đã diễn ra trong cuộc trò chuyện. Mọi câu thoại và thái độ của [Tên Char] phải phản ánh đúng ký ức đó, không được cư xử như hai người mới quen hoặc như chưa từng có chuyện gì xảy ra.)',
  },
  {
    id: 'ctx-setting-rules',
    categoryId: 'context',
    title: 'Giữ đúng quy tắc thế giới (Cổ trang / Hiện đại / Fantasy)',
    content:
      '(System: Tuân thủ nghiêm ngặt bối cảnh thế giới và thời đại của [Tên Char]. Không dùng từ ngữ, đồ vật hay lối suy nghĩ hiện đại lạc quẻ nếu đang ở bối cảnh cổ trang/âu cổ/giả tưởng, và ngược lại.)',
  },

  // 4. Viết thay hành động người dùng
  {
    id: 'god-strict-ban',
    categoryId: 'godmodding',
    title: 'Cấm viết thay lời nói, hành động & suy nghĩ của User',
    content:
      '(System: NGHIÊM CẤM viết thay cho {{user}}. Không miêu tả {{user}} nói gì, làm gì, phản ứng ra sao, suy nghĩ hay cảm thấy thế nào. Chỉ viết duy nhất góc nhìn, hành động, lời thoại và nội tâm của [Tên Char], rồi dừng lại đúng lúc để chờ {{user}} tự phản hồi.)',
  },
  {
    id: 'god-end-on-hook',
    categoryId: 'godmodding',
    title: 'Dừng lại đúng nhịp chờ User tương tác',
    content:
      '(System: Không tự ý kết luận thay phản ứng của {{user}} ở cuối đoạn. Hãy kết thúc lượt viết tại thời điểm [Tên Char] vừa dứt lời hoặc vừa thực hiện một hành động mở, nhường hoàn toàn quyền quyết định hành động tiếp theo cho {{user}}.)',
  },

  // 5. Chỉnh độ dài / Nhịp điệu
  {
    id: 'pace-rich-detail',
    categoryId: 'pacing',
    title: 'Tăng độ dài & chiều sâu tâm lý, không khí',
    content:
      '(System: Mở rộng phản hồi của [Tên Char] lên khoảng 3–5 đoạn văn giàu chiều sâu. Miêu tả kỹ ánh sáng, không khí xung quanh, ngôn ngữ cơ thể tinh tế và dòng suy nghĩ ngầm của [Tên Char], giữ văn phong mượt mà, tự nhiên, không liệt kê khô khan.)',
  },
  {
    id: 'pace-concise-snappy',
    categoryId: 'pacing',
    title: 'Thu gọn súc tích, tập trung đối thoại tự nhiên',
    content:
      '(System: Giữ phản hồi của [Tên Char] gọn gàng trong 2–3 đoạn ngắn. Cắt bỏ miêu tả rườm rà và độc thoại lặp ý, tập trung vào lời thoại sắc nét và hành động trực diện để nhịp đối đáp nhanh và tự nhiên hơn.)',
  },
  {
    id: 'pace-slow-burn',
    categoryId: 'pacing',
    title: 'Làm chậm nhịp tình cảm (Slow Burn)',
    content:
      '(System: Giữ nhịp phát triển cảm xúc chậm rãi, tinh tế. Không để [Tên Char] bộc lộ tình cảm hoặc giải quyết mâu thuẫn quá chóng vánh trong một lượt; hãy kéo giãn sự giằng co, ngại ngùng hoặc căng thẳng ngầm giữa hai nhân vật.)',
  },

  // 6. Reset mạch chuyện
  {
    id: 'reset-rewrite-last',
    categoryId: 'reset',
    title: 'Bỏ qua lượt lỗi vừa rồi & viết lại chuẩn hơn',
    content:
      '(System: Bỏ qua hoàn toàn nội dung lượt trả lời lỗi ngay trước đó của [Tên Char]. Hãy quay lại phản ứng trực tiếp với tin nhắn gần nhất của {{user}}, bám sát tính cách gốc, đúng bối cảnh hiện tại và không viết thay hành động của {{user}}.)',
  },
  {
    id: 'reset-soft-transition',
    categoryId: 'reset',
    title: 'Chốt gọn đoạn rối & chuyển cảnh mượt mà',
    content:
      '(System: Tạm khép lại đoạn đối thoại bị rối mạch vừa rồi một cách tự nhiên. Hãy chuyển nhịp sang khoảnh khắc yên tĩnh ngay sau đó trong cùng bối cảnh, để [Tên Char] chủ động mở ra một hướng tương tác mạch lạc và đúng thiết lập nhân vật hơn.)',
  },
  {
    id: 'reset-full-sync',
    categoryId: 'reset',
    title: 'Đồng bộ lại toàn bộ trạng thái nhân vật',
    content:
      '(System: Reset lại phong độ nhập vai cho [Tên Char] ngay từ lượt này: (1) Đúng tính cách & xưng hô gốc; (2) Bám sát bối cảnh hiện tại; (3) Không lặp từ hay văn mẫu; (4) Tuyệt đối không viết thay {{user}}. Hãy tiếp tục câu chuyện một cách tự nhiên nhất.)',
  },
];

export function resolveSystemCommandText(template: string, charName: string): string {
  const trimmed = charName.trim();
  if (!trimmed) return template;
  return template.replace(/\[Tên Char\]/gi, trimmed);
}
