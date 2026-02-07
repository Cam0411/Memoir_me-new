
import type { QuizQuestion } from './types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // AWARENESS (Giai đoạn 1: Giác Tỉnh, Lắng Nghe Tiếng Lòng)
  {
    id: 'A1',
    stage: 'AWARENESS',
    question: "Mình tin rằng mỗi chúng ta đều mang trong mình một kho báu riêng: những ký ức, dù lớn hay nhỏ. Có khi nào bạn chợt nhận ra mình muốn 'đóng khung' lại một khoảnh khắc nào đó, để nó không phai mờ theo thời gian không?",
    options: ['Có, đó là điều mình luôn trân trọng', 'Thỉnh thoảng mình cũng nghĩ về điều đó', 'Mình chưa từng nghĩ sâu đến vậy'],
  },
  {
    id: 'A2',
    stage: 'AWARENESS',
    question: "Trong nhịp sống hối hả này, bạn có thường 'dừng lại' một chút, để những suy nghĩ và cảm xúc của mình có không gian riêng để 'kể chuyện' không?",
    options: ['Có, mình thường xuyên lắng nghe', 'Thỉnh thoảng thôi, khi lòng mình muốn', 'Mình ước mình có thể, nhưng cuộc sống cứ cuốn đi'],
  },
  {
    id: 'A3',
    stage: 'AWARENESS',
    question: "Nếu những dòng cảm xúc, những mảnh ký ức đó có thể 'nói' lên tiếng lòng của bạn, bạn thường để chúng 'ngụ ngụ' ở đâu?",
    options: ['Trong cuốn sổ nhỏ đầy tâm tư', 'Điện thoại, nơi mọi ý nghĩ thoáng qua', 'Một file ẩn mình trên máy tính', 'Thường thì chúng chỉ lướt qua trong tâm trí thôi'],
  },
  {
    id: 'A4',
    stage: 'AWARENESS',
    question: "Mình hiểu cảm giác khi muốn bắt đầu viết một điều gì đó thật ý nghĩa, nhưng rồi lại đối diện với một 'khoảng trắng' vô tận. Bạn có bao giờ cảm thấy 'tiếng lòng' mình như bị mắc kẹt không?",
    options: ['Đúng vậy, cảm giác này rất quen thuộc', 'Thỉnh thoảng mình cũng bị như thế', 'Mình không gặp vấn đề này'],
  },
  {
    id: 'A5',
    stage: 'AWARENESS',
    question: "Sẽ thế nào nếu bạn có một 'người bạn' thầm lặng, mỗi ngày gửi đến một 'tia sáng' gợi mở câu chuyện của mình, và tất cả những gì bạn viết ra đều được 'dệt' thành một tấm thảm ký ức đầy màu sắc?",
    options: ['Nghe thật tuyệt, chắc chắn sẽ giúp ích', 'Một ý tưởng rất thú vị', 'Mình cần tìm hiểu thêm'],
  },
  // CONSIDERATION (Giai đoạn 2: Trăn Trở, Tìm Kiếm Một Lối Đi Mới)
  {
    id: 'C1',
    stage: 'CONSIDERATION',
    question: "Có lẽ bạn đã từng thử ghi chép, nhưng rồi lại bỏ dở. Nếu có một điều khiến bạn cảm thấy 'chùn bước' nhất trên hành trình này, đó sẽ là gì?",
    options: ['Đôi khi thấy dòng chảy thời gian trôi quá nhanh', 'Không biết nơi nào để \'neo đậu\' những ý tưởng đầu tiên', 'Sợ rằng những gì mình viết ra sẽ \'lạc lối\' mãi mãi', 'Khó để biến việc ghi chép thành một thói quen bền bỉ'],
  },
  {
    id: 'C2',
    stage: 'CONSIDERATION',
    question: "Hãy tưởng tượng cuộc đời mình là một cuốn sách, chương nào bạn sẽ muốn 'lật' lại nhiều nhất để tìm thấy chính mình?",
    options: ['Những trang viết về cảm xúc, về những rung động thật sâu', 'Những chương về thành tựu, những dấu mốc đã vượt qua', 'Những phần về hoài bão, những giấc mơ còn dang dở'],
  },
  {
    id: 'C3',
    stage: 'CONSIDERATION',
    question: "Vậy nếu có một 'không gian' thực sự dành cho bạn, nơi mọi điều bạn kể đều được đón nhận và sắp xếp một cách ý nghĩa... Bạn có muốn 'ghé thăm' để thấy nó hoạt động như một phép màu không?",
    options: ['Có, cho mình xem qua nhé', 'Có lẽ mình cần thêm chút thời gian'],
  },
  // DECISION (Giai đoạn 3: Hành Động, Mở Cánh Cửa Cuộc Đời)
  {
    id: 'D1',
    stage: 'DECISION',
    question: "Bạn nghĩ sao về một người bạn đồng hành luôn ở đó, mỗi ngày chỉ cần 5 phút, sẽ khẽ hỏi bạn một câu chuyện ý nghĩa, để mỗi ngày trôi qua không còn là 'trang giấy trắng' nữa?",
    options: ['Đó chính là điều mình đang tìm kiếm!', 'Nghe rất hấp dẫn', 'Cũng khá thú vị'],
  },
  {
    id: 'D2',
    stage: 'DECISION',
    question: "Bạn có muốn tất cả những cảm xúc, những cột mốc, những bài học quý giá của mình được 'tập hợp' và 'sắp xếp' thành một 'thư viện tâm hồn' độc nhất, để bạn có thể 'dạo bước' qua nó bất cứ lúc nào?",
    options: ['Chắc chắn rồi, nghe thật tuyệt!', "Một 'thư viện tâm hồn', thật ý nghĩa", 'Mình muốn xem thử'],
  },
  {
    id: 'D3',
    stage: 'DECISION',
    question: "Bạn đã sẵn sàng để nắm lấy từng khoảnh khắc, để câu chuyện cuộc đời mình là một tác phẩm nghệ thuật do chính mình vun đắp chưa?",
    options: ['Tôi đã sẵn sàng!', 'Hãy đồng hành cùng tôi!'],
  },
];