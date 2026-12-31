import type { Article, Category, CommentItem } from "./types";

export const SEED_CATEGORIES: Category[] = [
  {
    id: 1,
    slug: "tuyen-sinh",
    name: "Tuyển sinh",
    description:
      "Cập nhật nhanh nhất thông tin thi tốt nghiệp THPT, tuyển sinh đại học, cao đẳng và điểm chuẩn toàn quốc.",
    icon: "graduation-cap",
    sort_order: 1,
  },
  {
    id: 2,
    slug: "du-hoc",
    name: "Du học",
    description:
      "Cơ hội học bổng quốc tế, kinh nghiệm chuẩn bị hồ sơ và đời sống du học sinh Việt Nam.",
    icon: "globe",
    sort_order: 2,
  },
  {
    id: 3,
    slug: "phuong-phap-hoc",
    name: "Phương pháp học",
    description:
      "Kỹ năng tự học, ghi nhớ hiệu quả, quản lý thời gian và bí quyết chinh phục các kỳ thi quan trọng.",
    icon: "lightbulb",
    sort_order: 3,
  },
  {
    id: 4,
    slug: "chinh-sach",
    name: "Chính sách",
    description:
      "Các quy định mới nhất của Bộ GD&ĐT, học phí, đãi ngộ nhà giáo và đổi mới chương trình giáo dục.",
    icon: "landmark",
    sort_order: 4,
  },
  {
    id: 5,
    slug: "cong-nghe-giao-duc",
    name: "Công nghệ giáo dục",
    description:
      "Xu hướng AI trong lớp học, học trực tuyến, học liệu số và chuyển đổi số trong nhà trường.",
    icon: "cpu",
    sort_order: 5,
  },
];

export const SEED_ARTICLES: Article[] = [
  {
    id: 1,
    slug: "bo-gddt-cong-bo-du-thao-phuong-an-tuyen-sinh-dai-hoc-2027",
    title: "Bộ GD&ĐT công bố dự thảo phương án tuyển sinh đại học năm 2027 với nhiều điểm mới",
    category_slug: "tuyen-sinh",
    author: "Minh Anh",
    summary:
      "Dự thảo nhấn mạnh việc siết chặt xét tuyển sớm, công khai quy đổi điểm giữa các phương thức và tăng tính công bằng cho thí sinh cả nước.",
    content: `<p>Sáng 20/12, Bộ Giáo dục và Đào tạo (GD&ĐT) chính thức công bố dự thảo điều chỉnh Quy chế tuyển sinh đại học, cao đẳng năm 2027 để lấy ý kiến rộng rãi từ các cơ sở đào tạo, chuyên gia và học sinh phổ thông.</p><h3>Minh bạch hóa việc quy đổi điểm giữa các phương thức</h3><p>Theo dự thảo mới, các trường đại học sử dụng nhiều phương thức xét tuyển như điểm thi tốt nghiệp THPT, học bạ, đánh giá năng lực hay chứng chỉ ngoại ngữ quốc tế bắt buộc phải công bố bảng quy đổi điểm tương đương kèm cơ sở khoa học rõ ràng.</p><ul><li>Thống nhất quy tắc quy đổi điểm ưu tiên khu vực và đối tượng trên thang điểm 30.</li><li>Giới hạn chỉ tiêu xét tuyển sớm nhằm đảm bảo cơ hội công bằng cho thí sinh xét tuyển bằng kết quả thi tốt nghiệp.</li><li>Công bố đề án tuyển sinh chính thức tối thiểu 30 ngày trước khi mở cổng đăng ký nguyện vọng.</li></ul><blockquote>"Mục tiêu cao nhất của đợt điều chỉnh lần này là giảm áp lực đăng ký phức tạp cho thí sinh, đồng thời giúp các trường tuyển chọn đúng người học phù hợp năng lực." — Đại diện Vụ Giáo dục Đại học.</blockquote><p>Các thí sinh lớp 12 được khuyến cáo theo dõi sát thông tin từ cổng tuyển sinh chính thức của Bộ và từng trường đại học để chủ động xây dựng lộ trình ôn tập phù hợp ngay từ học kỳ II.</p>`,
    image_url:
      "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80",
    views: 18420,
    featured: true,
    is_hot: true,
    published: true,
    published_at: "2026-12-20",
  },
  {
    id: 2,
    slug: "hon-150-suat-hoc-bong-chinh-phu-uc-va-chau-au-2027",
    title: "Hơn 150 suất học bổng chính phủ Úc và châu Âu mở đơn cho sinh viên Việt Nam",
    category_slug: "du-hoc",
    author: "Thanh Hà",
    summary:
      "Nhiều chương trình học bổng toàn phần bậc đại học và thạc sĩ ưu tiên các ngành bán dẫn, AI, năng lượng sạch và khoa học giáo dục.",
    content: `<p>Mùa học bổng quốc tế 2027 đang bước vào giai đoạn cao điểm khi hàng loạt chương trình tài trợ từ chính phủ Úc, Đức, Pháp và Bắc Âu đồng loạt mở cổng tiếp nhận hồ sơ từ ứng viên Việt Nam.</p><h3>Những nhóm ngành được ưu tiên tài trợ</h3><p>So với những năm trước, các quỹ học bổng năm nay gia tăng mạnh số lượng suất cho các lĩnh vực có nhu cầu nhân lực toàn cầu cao như:</p><ul><li>Kỹ thuật vi mạch bán dẫn và Trí tuệ nhân tạo (AI).</li><li>Năng lượng tái tạo, biến đổi khí hậu và phát triển bền vững.</li><li>Công nghệ y sinh, quản lý y tế cộng đồng và sư phạm số.</li></ul><p>Ngoài yêu cầu điểm trung bình học tập (GPA) và chứng chỉ tiếng Anh như IELTS 6.5 trở lên, hội đồng xét duyệt đặc biệt đánh giá cao bài luận cá nhân có định hướng đóng góp rõ ràng cho cộng đồng sau khi tốt nghiệp.</p><blockquote>Lời khuyên từ cựu du học sinh: "Đừng đợi đến sát hạn mới viết bài luận. Hãy dành ít nhất 2 tháng để kể câu chuyện thật của bạn và nhận góp ý từ giảng viên hoặc mentor."</blockquote>`,
    image_url:
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80",
    views: 15280,
    featured: true,
    is_hot: true,
    published: true,
    published_at: "2026-12-19",
  },
  {
    id: 3,
    slug: "ung-dung-ai-ca-nhan-hoa-lo-trinh-tu-hoc",
    title: "Ứng dụng AI cá nhân hóa lộ trình tự học: Cơ hội và giới hạn trong nhà trường",
    category_slug: "cong-nghe-giao-duc",
    author: "Quốc Bảo",
    summary:
      "Trợ lý học tập AI giúp học sinh nhanh chóng xác định lỗ hổng kiến thức, nhưng giáo viên vẫn giữ vai trò dẫn dắt tư duy phản biện.",
    content: `<p>Trong năm học 2026–2027, ngày càng nhiều trường phổ thông và đại học tại Việt Nam thí điểm tích hợp nền tảng trí tuệ nhân tạo (AI) vào hệ thống quản lý học tập nhằm hỗ trợ học sinh ôn luyện theo nhịp độ riêng.</p><h3>Cá nhân hóa bài tập theo năng lực thực tế</h3><p>Thay vì làm cùng một bộ đề giống nhau, hệ thống AI có thể phân tích lỗi sai thường gặp của từng em để gợi ý lý thuyết cần xem lại và tự động điều chỉnh độ khó của bài tập tiếp theo.</p><ul><li>Tiết kiệm thời gian chấm bài trắc nghiệm và tổng hợp báo cáo tiến độ cho giáo viên.</li><li>Giúp học sinh nhút nhát tự tin đặt câu hỏi và thực hành ngoại ngữ mọi lúc.</li><li>Cảnh báo sớm nguy cơ mất gốc trước các kỳ kiểm tra định kỳ.</li></ul><p>Tuy nhiên, các chuyên gia giáo dục nhấn mạnh AI chỉ nên đóng vai trò "gia sư gợi ý", không được làm thay bài tập. Nhà trường cần hướng dẫn học sinh kiểm chứng thông tin và rèn luyện kỹ năng giải quyết vấn đề độc lập.</p>`,
    image_url:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    views: 13960,
    featured: true,
    is_hot: true,
    published: true,
    published_at: "2026-12-18",
  },
  {
    id: 4,
    slug: "quoc-hoi-thong-qua-lo-trinh-mien-giam-hoc-phi-moi",
    title: "Quốc hội thông qua lộ trình miễn, giảm học phí mới cho học sinh phổ thông công lập",
    category_slug: "chinh-sach",
    author: "Hoàng Nam",
    summary:
      "Chính sách mới giúp giảm đáng kể gánh nặng tài chính cho hàng triệu gia đình, đồng thời nâng cao tỷ lệ tiếp cận giáo dục công bằng.",
    content: `<p>Chính sách hỗ trợ học phí mới vừa được thông qua nhận được sự đồng thuận rất cao từ phụ huynh, nhà giáo và giới nghiên cứu giáo dục trên cả nước.</p><h3>Trọng tâm hướng đến vùng khó khăn và gia đình thu nhập thấp</h3><p>Ngân sách nhà nước sẽ bổ sung nguồn lực đảm bảo chi thường xuyên cho các cơ sở giáo dục công lập, đồng thời hỗ trợ chi phí học tập thiết yếu như sách giáo khoa và bữa ăn bán trú tại các xã vùng sâu, vùng xa.</p><ul><li>Đảm bảo không có học sinh phải bỏ học vì hoàn cảnh kinh tế khó khăn.</li><li>Khuyến khích các địa phương chủ động cân đối ngân sách để mở rộng đối tượng thụ hưởng.</li><li>Tăng cường giám sát công khai các khoản thu đầu năm học trong nhà trường.</li></ul><p>Bộ GD&ĐT đang khẩn trương ban hành thông tư hướng dẫn chi tiết để các Sở GD&ĐT kịp thời triển khai đồng bộ từ học kỳ tới.</p>`,
    image_url:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80",
    views: 21450,
    featured: true,
    is_hot: true,
    published: true,
    published_at: "2026-12-17",
  },
  {
    id: 5,
    slug: "bi-quyet-active-recall-va-spaced-repetition-on-thi",
    title: "Bí quyết áp dụng phương pháp Active Recall và Spaced Repetition khi ôn thi học kỳ",
    category_slug: "phuong-phap-hoc",
    author: "Lan Chi",
    summary:
      "Thay vì đọc đi đọc lại vở ghi nhiều giờ liền, kỹ thuật gợi nhớ chủ động kết hợp lặp lại ngắt quãng giúp tăng gấp đôi khả năng ghi nhớ dài hạn.",
    content: `<p>Nhiều học sinh than phiền rằng dù dành hàng giờ gạch chân sách giáo khoa nhưng khi bước vào phòng thi vẫn dễ quên kiến thức. Nguyên nhân cốt lõi nằm ở thói quen học thụ động.</p><h3>Active Recall — Tự kiểm tra thay vì đọc lại</h3><p>Active Recall yêu cầu bạn đóng sách lại và tự đặt câu hỏi để não bộ chủ động truy xuất thông tin. Quá trình "cố gắng nhớ lại" này giúp củng cố các liên kết thần kinh mạnh mẽ hơn rất nhiều so với việc đọc lướt.</p><h3>Spaced Repetition — Ôn tập đúng thời điểm sắp quên</h3><p>Hãy chia lịch ôn tập theo các khoảng thời gian tăng dần: sau 1 ngày, 3 ngày, 7 ngày và 14 ngày. Bạn có thể dùng sổ tay flashcard hoặc ứng dụng số để theo dõi hiệu quả hơn.</p><blockquote>"Học thông minh không phải là ngồi trước bàn lâu hơn, mà là buộc bộ não làm việc tích cực trong khoảng thời gian tập trung cao độ."</blockquote>`,
    image_url:
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1200&q=80",
    views: 11840,
    featured: false,
    is_hot: false,
    published: true,
    published_at: "2026-12-16",
  },
  {
    id: 6,
    slug: "lich-thi-danh-gia-nang-luc-hai-dai-hoc-quoc-gia-2027",
    title: "Lịch thi đánh giá năng lực của hai Đại học Quốc gia dự kiến năm 2027",
    category_slug: "tuyen-sinh",
    author: "Đức Huy",
    summary:
      "Thí sinh có thể chủ động chọn đợt thi phù hợp từ tháng 3 đến tháng 6 với cấu trúc đề bám sát Chương trình GDPT mới.",
    content: `<p>Đại học Quốc gia Hà Nội và Đại học Quốc gia TP.HCM vừa công bố khung thời gian dự kiến cho kỳ thi đánh giá năng lực năm 2027 nhằm giúp học sinh lớp 12 sớm có kế hoạch ôn luyện.</p><h3>Mở rộng điểm thi tại nhiều tỉnh thành</h3><p>Để giảm chi phí đi lại cho thí sinh ở xa, cả hai đơn vị đều dự kiến bổ sung thêm cụm thi mới tại khu vực miền Trung, Tây Nguyên và Đồng bằng sông Cửu Long.</p><ul><li>Đợt 1 dự kiến diễn ra vào cuối tháng 3/2027.</li><li>Đợt 2 diễn ra vào cuối tháng 5 hoặc đầu tháng 6/2027.</li><li>Cấu trúc bài thi tăng cường câu hỏi vận dụng thực tiễn và đọc hiểu dữ liệu.</li></ul><p>Các thí sinh nên làm thử đề minh họa trên hệ thống chính thức để quen với áp lực thời gian và giao diện thi trên máy tính.</p>`,
    image_url:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80",
    views: 16320,
    featured: false,
    is_hot: false,
    published: true,
    published_at: "2026-12-15",
  },
  {
    id: 7,
    slug: "thu-vien-dai-hoc-chuyen-minh-khong-gian-sang-tao-24-7",
    title: "Thư viện đại học chuyển mình thành không gian sáng tạo và học tập mở 24/7",
    category_slug: "cong-nghe-giao-duc",
    author: "Ngọc Linh",
    summary:
      "Không chỉ là nơi mượn sách truyền thống, thư viện hiện đại tích hợp phòng lab đa phương tiện, không gian họp nhóm và kho học liệu số khổng lồ.",
    content: `<p>Thay vì hình ảnh yên tĩnh và khép kín như trước đây, hàng loạt thư viện trường đại học tại Hà Nội, Đà Nẵng và TP.HCM đã được cải tạo thành mô hình Learning Commons hiện đại.</p><h3>Kết nối tri thức số và cộng tác nhóm</h3><p>Sinh viên có thể đặt phòng thảo luận cách âm qua ứng dụng điện thoại, truy cập miễn phí hàng chục nghìn tạp chí khoa học quốc tế và mượn thiết bị quay dựng phục vụ bài tập dự án.</p><p>Trong mùa thi, nhiều thư viện mở cửa đến khuya hoặc hoạt động 24/7 kèm khu vực nghỉ ngơi ngắn, tạo môi trường học tập an toàn và đầy cảm hứng cho sinh viên.</p>`,
    image_url:
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80",
    views: 8740,
    featured: false,
    is_hot: false,
    published: true,
    published_at: "2026-12-14",
  },
  {
    id: 8,
    slug: "kinh-nghiem-chon-nganh-chuan-bi-ho-so-du-hoc-duc",
    title: "Kinh nghiệm chọn ngành và chuẩn bị hồ sơ du học Đức miễn học phí",
    category_slug: "du-hoc",
    author: "Thu Trang",
    summary:
      "Nắm rõ lộ trình học tiếng Đức, thủ tục APS và chứng minh tài chính giúp học sinh tiết kiệm tối đa thời gian và chi phí làm hồ sơ.",
    content: `<p>Đức tiếp tục là điểm đến hấp dẫn hàng đầu của học sinh Việt Nam nhờ chất lượng đào tạo kỹ thuật, kinh tế vượt trội và chính sách miễn học phí tại phần lớn trường đại học công lập.</p><h3>Ba mốc quan trọng cần chuẩn bị sớm</h3><ul><li><strong>Ngoại ngữ:</strong> Nên bắt đầu học tiếng Đức từ lớp 10 hoặc 11 để đạt tối thiểu trình độ B1/B2 trước khi nộp hồ sơ dự bị đại học.</li><li><strong>Thủ tục APS:</strong> Kiểm tra kỹ giấy tờ học tập và đăng ký phỏng vấn sớm để tránh trùng lịch cao điểm.</li><li><strong>Kế hoạch tài chính:</strong> Chuẩn bị tài khoản phong tỏa theo mức quy định mới nhất và tìm hiểu các chương trình làm thêm hợp pháp cho sinh viên.</li></ul><p>Sự chủ động trong khâu tìm hiểu thông tin từ trang chính thức của DAAD Việt Nam sẽ giúp bạn tránh được nhiều rủi ro không đáng có.</p>`,
    image_url:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
    views: 10920,
    featured: false,
    is_hot: false,
    published: true,
    published_at: "2026-12-13",
  },
  {
    id: 9,
    slug: "cach-lap-thoi-gian-bieu-pomodoro-can-bang-hoc-tap",
    title: "Cách lập thời gian biểu Pomodoro cân bằng giữa học tập, thể thao và giấc ngủ",
    category_slug: "phuong-phap-hoc",
    author: "Tuấn Kiệt",
    summary:
      "Chu kỳ tập trung 25 phút học - 5 phút nghỉ giúp giảm tình trạng học dồn, tăng sự tỉnh táo và bảo vệ sức khỏe tinh thần mùa thi.",
    content: `<p>Áp lực bài vở dày đặc khiến nhiều học sinh có thói quen thức khuya liên tục. Tuy nhiên, thiếu ngủ lại làm suy giảm nghiêm trọng khả năng tiếp thu và tập trung ngày hôm sau.</p><h3>Bắt đầu đơn giản với 4 phiên Pomodoro mỗi tối</h3><p>Chọn một nhiệm vụ cụ thể như giải 15 câu trắc nghiệm Toán hoặc học 20 từ vựng tiếng Anh. Tắt thông báo điện thoại, đặt đồng hồ 25 phút tập trung tuyệt đối, sau đó đứng dậy vươn vai và uống nước trong 5 phút.</p><p>Sau 4 phiên liên tiếp, hãy nghỉ dài 20–30 phút. Kết hợp 30 phút vận động thể thao buổi chiều và ngủ đủ 7–8 tiếng sẽ giúp bạn duy trì phong độ bền bỉ suốt năm học.</p>`,
    image_url:
      "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?auto=format&fit=crop&w=1200&q=80",
    views: 9450,
    featured: false,
    is_hot: false,
    published: true,
    published_at: "2026-12-12",
  },
  {
    id: 10,
    slug: "de-xuat-tang-phu-cap-uu-dai-nghe-cho-giao-vien",
    title: "Đề xuất tăng phụ cấp ưu đãi nghề cho giáo viên mầm non và vùng đặc biệt khó khăn",
    category_slug: "chinh-sach",
    author: "Hồng Vân",
    summary:
      "Chính sách mới kỳ vọng giữ chân đội ngũ nhà giáo trẻ, thu hút nhân lực chất lượng cao gắn bó lâu dài với sự nghiệp trồng người.",
    content: `<p>Trước thực trạng thiếu hụt giáo viên cục bộ tại một số địa phương và bậc học mầm non, Bộ GD&ĐT phối hợp với các bộ ngành liên quan đang hoàn thiện đề xuất điều chỉnh mức phụ cấp ưu đãi nghề.</p><h3>Ghi nhận đúng áp lực công việc đặc thù</h3><p>Giáo viên mầm non thường làm việc từ 9–10 giờ mỗi ngày với áp lực chăm sóc và giáo dục trẻ nhỏ rất cao. Việc nâng phụ cấp kết hợp cải thiện điều kiện nhà công vụ cho thầy cô vùng cao được kỳ vọng tạo động lực thiết thực.</p><p>Bên cạnh thu nhập, nhiều chuyên gia cũng đề xuất giảm bớt thủ tục hành chính, sổ sách không cần thiết để nhà giáo toàn tâm đầu tư cho bài giảng sáng tạo.</p>`,
    image_url:
      "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1200&q=80",
    views: 12670,
    featured: false,
    is_hot: false,
    published: true,
    published_at: "2026-12-11",
  },
  {
    id: 11,
    slug: "xu-huong-nganh-hoc-hot-nam-2027-khoi-nganh-xanh",
    title: "Xu hướng ngành học hot năm 2027: Khối ngành xanh và khoa học dữ liệu bứt phá",
    category_slug: "tuyen-sinh",
    author: "Gia Hưng",
    summary:
      "Nhu cầu tuyển dụng nhân lực am hiểu phân tích dữ liệu, phát triển bền vững và kinh tế số tăng mạnh tại các doanh nghiệp lớn.",
    content: `<p>Báo cáo thị trường lao động cuối năm 2026 cho thấy cơ cấu ngành nghề được doanh nghiệp săn đón đang chuyển dịch mạnh mẽ theo hướng số hóa và xanh hóa.</p><h3>Ba gợi ý cho học sinh đang cân nhắc chọn ngành</h3><ul><li><strong>Khoa học dữ liệu & AI ứng dụng:</strong> Không chỉ trong công nghệ thông tin mà còn cần thiết ở tài chính, logistics và y tế.</li><li><strong>Quản trị năng lượng & môi trường:</strong> Đáp ứng tiêu chuẩn phát triển bền vững (ESG) của doanh nghiệp xuất khẩu.</li><li><strong>Thiết kế trải nghiệm & truyền thông số:</strong> Kết hợp giữa tư duy sáng tạo, tâm lý học và công nghệ mới.</li></ul><p>Tuy nhiên, yếu tố quyết định thành công lâu dài vẫn là sự phù hợp giữa sở thích, năng lực cá nhân và tinh thần học hỏi suốt đời.</p>`,
    image_url:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
    views: 14190,
    featured: false,
    is_hot: false,
    published: true,
    published_at: "2026-12-10",
  },
  {
    id: 12,
    slug: "5-nen-tang-hoc-truc-tuyen-mien-phi-ky-nang-stem",
    title: "5 nền tảng học trực tuyến miễn phí giúp học sinh tự rèn kỹ năng STEM tại nhà",
    category_slug: "cong-nghe-giao-duc",
    author: "Phương Thảo",
    summary:
      "Kho bài giảng tương tác, thí nghiệm mô phỏng 3D và khóa lập trình cơ bản mở ra cơ hội tiếp cận tri thức chất lượng cao cho mọi học sinh.",
    content: `<p>Nhờ sự phát triển của học liệu mở (OER), chỉ với một chiếc máy tính bảng hoặc laptop kết nối Internet, học sinh phổ thông đã có thể tự thực hành các thí nghiệm Vật lý, Hóa học và lập trình hoàn toàn miễn phí.</p><h3>Ưu điểm của thí nghiệm mô phỏng trực tuyến</h3><p>Các phòng thí nghiệm ảo cho phép học sinh thay đổi tham số mạch điện, phản ứng hóa học hay quỹ đạo chuyển động để trực quan hóa nguyên lý khó hiểu mà không gặp rủi ro an toàn.</p><p>Để việc tự học đạt hiệu quả cao, học sinh nên đặt mục tiêu hoàn thành theo tuần và ghi chép lại những câu hỏi thắc mắc để trao đổi cùng thầy cô trên lớp.</p>`,
    image_url:
      "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=1200&q=80",
    views: 10310,
    featured: false,
    is_hot: false,
    published: true,
    published_at: "2026-12-09",
  },
  {
    id: 13,
    slug: "du-hoc-sinh-viet-tai-nhat-chia-se-vuot-rao-can-ngon-ngu",
    title: "Cộng đồng du học sinh Việt tại Nhật Bản chia sẻ cách vượt qua rào cản ngôn ngữ",
    category_slug: "du-hoc",
    author: "Khánh Vy",
    summary:
      "Tham gia câu lạc bộ giao lưu địa phương, đọc tin tức ngắn mỗi sáng và mạnh dạn trò chuyện giúp cải thiện khả năng phản xạ rõ rệt.",
    content: `<p>Dù đã có chứng chỉ tiếng Nhật trước khi lên đường, không ít tân du học sinh vẫn cảm thấy bỡ ngỡ trước tốc độ nói tự nhiên và văn hóa giao tiếp nơi giảng đường đại học Nhật Bản.</p><h3>Học từ đời sống thực tế mỗi ngày</h3><p>Thay vì chỉ bám vào sách giáo trình ngữ pháp, các bạn sinh viên năm cuối khuyên người mới nên ghi âm lại các mẫu câu thông dụng khi đi tàu điện, siêu thị hoặc làm việc nhóm và tích cực tham gia hoạt động ngoại khóa cùng sinh viên bản xứ.</p><p>Sự kiên nhẫn và cởi mở đón nhận góp ý sẽ biến giai đoạn khó khăn ban đầu thành kỷ niệm đáng nhớ nhất của tuổi trẻ.</p>`,
    image_url:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80",
    views: 7890,
    featured: false,
    is_hot: false,
    published: true,
    published_at: "2026-12-08",
  },
  {
    id: 14,
    slug: "doi-moi-kiem-tra-danh-gia-mon-ngu-van",
    title: "Đổi mới kiểm tra đánh giá môn Ngữ văn: Khuyến khích tư duy độc lập, nói không với văn mẫu",
    category_slug: "chinh-sach",
    author: "Văn Tùng",
    summary:
      "Sử dụng ngữ liệu hoàn toàn ngoài sách giáo khoa trong các đề kiểm tra giúp khơi dậy năng lực cảm thụ và lập luận thực chất của học sinh.",
    content: `<p>Việc đổi mới cách ra đề và chấm thi môn Ngữ văn theo định hướng phát triển năng lực đang tạo nên những chuyển biến tích cực trong cả cách dạy của thầy lẫn cách học của trò.</p><h3>Khi học sinh được lắng nghe góc nhìn riêng</h3><p>Thay vì học thuộc lòng hàng chục bài văn mẫu, học sinh giờ đây được rèn kỹ năng đọc hiểu nhanh văn bản mới, nhận diện luận điểm và trình bày chính kiến cá nhân một cách mạch lạc, có dẫn chứng thuyết phục.</p><p>Nhiều giáo viên nhận xét không khí tiết học trở nên sôi nổi hơn hẳn khi học sinh biết rằng quan điểm sáng tạo, hợp lý của mình luôn được trân trọng.</p>`,
    image_url:
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1200&q=80",
    views: 13240,
    featured: false,
    is_hot: false,
    published: true,
    published_at: "2026-12-07",
  },
];

export const SEED_COMMENTS: CommentItem[] = [
  {
    id: 1,
    article_id: 1,
    author_name: "Nguyễn Minh Tuấn",
    content:
      "Bài viết tổng hợp rất rõ ràng và dễ hiểu, giúp học sinh và phụ huynh kịp thời nắm bắt thông tin mới.",
    status: "approved",
    created_at: "2026-12-20T09:15:00Z",
  },
  {
    id: 2,
    article_id: 1,
    author_name: "Trần Thị Mai",
    content:
      "Mong EduNews tiếp tục cập nhật thêm các hướng dẫn và kinh nghiệm thực tế trong thời gian tới!",
    status: "approved",
    created_at: "2026-12-20T14:40:00Z",
  },
];
