// accountDictionary.js
export const accountDict = {
  // Tiền mặt và thanh toán
  "1011": "Tiền mặt tại đơn vị",
  "1012": "Tiền mặt tại đơn vị hạch toán báo sổ",
  "1311": "Tài khoản tiền chuyển khoản",
  
  // Tiền gửi
  "4211": "Tiền gửi không kỳ hạn",
  "4212": "Tiền gửi có kỳ hạn",
  "4231": "Tiền gửi tiết kiệm không kỳ hạn",
  "4232": "Tiền gửi tiết kiệm có kỳ hạn",
  
  // Lãi phải trả
  "4911": "Lãi phải trả cho tiền gửi",
  "4913": "Lãi phải trả cho tiền gửi tiết kiệm",
  "801": "Trả lãi tiền gửi",
  
  // Lãi phải thu
  "3941": "Lãi phải thu từ cho vay",
  "702": "Thu lãi cho vay",
  "709": "Thu khác từ hoạt động tín dụng",
  "79109": "Thu nhập khác",
  
  // Chi phí chờ phân bổ - Doanh thu chờ phân bổ
  "388": "Chi phí chờ phân bổ",
  "488": "Doanh thu chờ phân bổ",
  
  // Cho vay
  "211": "Cho vay ngắn hạn",
  "2111": "Cho vay ngắn hạn trong hạn",
  "2112": "Cho vay ngắn hạn quá hạn",
  "2115": "Cho vay ngắn hạn có khả năng mất vốn",
  "212": "Cho vay trung hạn",
  "2121": "Cho vay trung hạn trong hạn",
  "2122": "Cho vay trung hạn quá hạn",
  "2125": "Cho vay trung hạn có khả năng mất vốn",
  "213": "Cho vay dài hạn",
  "2131": "Cho vay dài hạn trong hạn",
  "2132": "Cho vay dài hạn quá hạn",
  "2135": "Cho vay dài hạn có khả năng mất vốn",
  
  // Dự phòng
  "2191": "Dự phòng cụ thể",
  "2192": "Dự phòng chung",
  "8822": "Chi dự phòng cụ thể",
  
  // Ngoại bảng - Tài sản đảm bảo
  "992": "Tài sản khác giữ hộ",
  "993": "Tài sản thuê ngoài",
  "994": "Tài sản thế chấp cầm cố của khách hàng",
  "995": "Tài sản gán, xiết nợ chờ xử lý",
  "996": "Các GTCG của khách hàng đưa cầm cố",
  
  // Ngoại bảng - Theo dõi
  "941": "Lãi cho vay chưa thu được",
  "9711": "Nợ gốc bị tổn thất đang trong thời gian theo dõi",
  "9712": "Nợ lãi bị tổn thất đang trong thời gian theo dõi",
  "9821": "Nợ trong hạn (hợp vốn)",
  
  // Cho vay hợp vốn
  "481": "Nhận vốn để cấp tín dụng hợp vốn",
  "4591": "Tiền thu từ việc bán nợ, tài sản bảo đảm nợ",
  "4599": "Các khoản chờ thanh toán khác",
  "809": "Chi phí khác cho hoạt động tín dụng"
};

export const questions = [
  // ==========================================
  // A. NGHIỆP VỤ HUY ĐỘNG TIỀN GỬI (Tiết kiệm)
  // ==========================================
  
  // 1. Mở sổ
  {
    id: 1,
    title: "1.1. Mở sổ tiền gửi tiết kiệm có kỳ hạn (nhận tiền)",
    correctDebit: ["1011", "1311"],
    correctCredit: ["4232", "4231", "4212"]
  },
  
  // 2. Dự chi
  {
    id: 2,
    title: "2.1. Dự chi lãi tiền gửi định kỳ",
    correctDebit: ["801"],
    correctCredit: ["4911", "4913"]
  },
  
  // 3. Lãi nhập gốc
  {
    id: 3,
    title: "3.1. Nhập lãi vào gốc khi đến hạn khách hàng không rút",
    correctDebit: ["4911", "4913", "801"],
    correctCredit: ["4232", "4231", "4212"]
  },
  
  // 4. Trả lãi
  {
    id: 4,
    title: "4.1. Trả lãi trước (đầu kỳ)",
    correctDebit: ["388"],
    correctCredit: ["1011", "1311"]
  },
  {
    id: 5,
    title: "4.2. Phân bổ chi phí lãi trả trước hàng tháng",
    correctDebit: ["801"],
    correctCredit: ["388"]
  },
  {
    id: 6,
    title: "4.3. Trả lãi định kỳ / trả sau",
    correctDebit: ["4911", "4913", "801"],
    correctCredit: ["1011", "1311"]
  },
  
  // 5. Rút gốc một phần
  {
    id: 7,
    title: "5.1. Rút gốc một phần từ tiền gửi không kỳ hạn",
    correctDebit: ["4231", "4211"],
    correctCredit: ["1011", "1311"]
  },
  {
    id: 8,
    title: "5.2. Trả lãi rút gốc một phần (lãi suất không kỳ hạn)",
    correctDebit: ["801"],
    correctCredit: ["1011", "1311"]
  },
  
  // 6. Gửi thêm
  {
    id: 9,
    title: "6.1. Gửi thêm vào sổ tiết kiệm không kỳ hạn",
    correctDebit: ["1011", "1311"],
    correctCredit: ["4231", "4211"]
  },
  
  // 7. Tất toán
  {
    id: 10,
    title: "7.1. Tất toán trước hạn - Trả gốc",
    correctDebit: ["4232", "4212"],
    correctCredit: ["1011", "1311"]
  },
  {
    id: 11,
    title: "7.2. Tất toán trước hạn - Trả lãi (lãi suất không kỳ hạn)",
    correctDebit: ["4911", "4913", "801"],
    correctCredit: ["1011", "1311"]
  },
  {
    id: 12,
    title: "7.3. Tất toán trước hạn - Hoàn dự chi (khác năm tài chính)",
    correctDebit: ["4911", "4913"],
    correctCredit: ["79109"]
  },
  {
    id: 13,
    title: "7.4. Tất toán trước hạn - Hoàn dự chi (cùng năm tài chính)",
    correctDebit: ["4911", "4913"],
    correctCredit: ["801"]
  },
  {
    id: 14,
    title: "7.5. Tất toán đúng hạn - Trả gốc",
    correctDebit: ["4232", "4212"],
    correctCredit: ["1011", "1311"]
  },
  {
    id: 15,
    title: "7.6. Tất toán đúng hạn - Trả lãi",
    correctDebit: ["4911", "4913", "801"],
    correctCredit: ["1011", "1311"]
  },
  
  // ==========================================
  // B. NGHIỆP VỤ CHO VAY (Tín dụng)
  // ==========================================
  
  // 1. Nhận tài sản thế chấp
  {
    id: 16,
    title: "1.1. Nhập ngoại bảng giá trị tài sản thế chấp",
    correctDebit: ["994", "996", "992"],
    correctCredit: []
  },
  
  // 2. Giải ngân
  {
    id: 17,
    title: "2.1. Giải ngân cho vay khách hàng",
    correctDebit: ["211", "212", "213"],
    correctCredit: ["1011", "1311"]
  },
  
  // 3. Dự thu
  {
    id: 18,
    title: "3.1. Dự thu lãi cho vay định kỳ",
    correctDebit: ["3941"],
    correctCredit: ["702"]
  },
  
  // 4. Thu lãi
  {
    id: 19,
    title: "4.1. Thu lãi theo định kỳ",
    correctDebit: ["1011", "1311"],
    correctCredit: ["3941", "702"]
  },
  {
    id: 20,
    title: "4.2. Thu lãi trước (ghi nhận vào doanh thu chờ phân bổ)",
    correctDebit: ["1011", "1311"],
    correctCredit: ["488"]
  },
  {
    id: 21,
    title: "4.3. Phân bổ doanh thu lãi trả trước hàng tháng",
    correctDebit: ["488"],
    correctCredit: ["702"]
  },
  
  // 5. Thu gốc, lãi
  {
    id: 22,
    title: "5.1. Thu gốc trước hạn",
    correctDebit: ["1011", "1311"],
    correctCredit: ["211", "212", "213"]
  },
  {
    id: 23,
    title: "5.2. Thu lãi trước hạn",
    correctDebit: ["1011", "1311"],
    correctCredit: ["3941", "702"]
  },
  {
    id: 24,
    title: "5.3. Thu phạt trả gốc trước hạn",
    correctDebit: ["1011", "1311"],
    correctCredit: ["709"]
  },
  {
    id: 25,
    title: "5.4. Thu gốc đúng hạn",
    correctDebit: ["1011", "1311"],
    correctCredit: ["211", "212", "213"]
  },
  {
    id: 26,
    title: "5.5. Thu lãi đúng hạn",
    correctDebit: ["1011", "1311"],
    correctCredit: ["3941", "702"]
  },
  
  // 6. Thoái thu lãi
  {
    id: 27,
    title: "6.1. Phân bổ nốt phần lãi đã thu trước (thoái thu)",
    correctDebit: ["488"],
    correctCredit: ["702"]
  },
  {
    id: 28,
    title: "6.2. Trả lại lãi thừa cho khách hàng (đã hạch toán vào 488)",
    correctDebit: ["488"],
    correctCredit: ["1011", "1311"]
  },
  {
    id: 29,
    title: "6.3. Trả lại lãi thừa cho khách hàng (cùng năm tài chính)",
    correctDebit: ["702"],
    correctCredit: ["1011", "1311"]
  },
  {
    id: 30,
    title: "6.4. Trả lại lãi thừa cho khách hàng (khác năm tài chính)",
    correctDebit: ["809"],
    correctCredit: ["1011", "1311"]
  },
  
  // 7. Xuất tài sản đảm bảo
  {
    id: 31,
    title: "7.1. Xuất ngoại bảng tài sản thế chấp khi tất toán khoản vay",
    correctDebit: [],
    correctCredit: ["994", "996", "992"]
  },
  
  // 8. Định giá tài sản đảm bảo
  {
    id: 32,
    title: "8.1. Định giá ghi tăng giá trị tài sản đảm bảo",
    correctDebit: ["994", "996", "992"],
    correctCredit: []
  },
  {
    id: 33,
    title: "8.2. Định giá ghi giảm giá trị tài sản đảm bảo",
    correctDebit: [],
    correctCredit: ["994", "996", "992"]
  },
  
  // 9. Chuyển nhóm nợ
  {
    id: 34,
    title: "9.1. Chuyển nợ từ nhóm thấp lên nhóm cao hơn",
    correctDebit: ["2112", "2122", "2132"],
    correctCredit: ["2111", "2121", "2131"]
  },
  
  // 10. Thoái dự thu
  {
    id: 35,
    title: "10.1. Thoái dự thu (cùng năm tài chính)",
    correctDebit: ["702"],
    correctCredit: ["3941"]
  },
  {
    id: 36,
    title: "10.2. Thoái dự thu (khác năm tài chính)",
    correctDebit: ["809"],
    correctCredit: ["3941"]
  },
  {
    id: 37,
    title: "10.3. Nhập ngoại bảng theo dõi lãi cho vay chưa thu được",
    correctDebit: ["941"],
    correctCredit: []
  },
  
  // 11. Thu nợ quá hạn
  {
    id: 38,
    title: "11.1. Thu nợ gốc quá hạn",
    correctDebit: ["1011", "1311"],
    correctCredit: ["2112", "2122", "2132"]
  },
  {
    id: 39,
    title: "11.2. Thu nợ lãi quá hạn",
    correctDebit: ["1011", "1311"],
    correctCredit: ["702"]
  },
  {
    id: 40,
    title: "11.3. Xuất ngoại bảng lãi cho vay chưa thu được đã thu hồi",
    correctDebit: [],
    correctCredit: ["941"]
  },
  
  // 12. Dự phòng
  {
    id: 41,
    title: "12.1. Trích lập dự phòng cụ thể rủi ro tín dụng",
    correctDebit: ["8822"],
    correctCredit: ["2191"]
  },
  {
    id: 42,
    title: "12.2. Hoàn nhập dự phòng cụ thể",
    correctDebit: ["2191"],
    correctCredit: ["8822", "79109"]
  },
  
  // 13. Phát mại tài sản
  {
    id: 43,
    title: "13.1. Xuất theo dõi tài sản đảm bảo khi phát mại",
    correctDebit: [],
    correctCredit: ["994", "992", "993", "996"]
  },
  {
    id: 44,
    title: "13.2. Nhập theo dõi tài sản gán, xiết nợ chờ xử lý",
    correctDebit: ["995"],
    correctCredit: []
  },
  {
    id: 45,
    title: "13.3. Thu tiền bán tài sản đảm bảo",
    correctDebit: ["1011", "1311"],
    correctCredit: ["4591"]
  },
  {
    id: 46,
    title: "13.4. Xuất theo dõi tài sản gán, xiết nợ đã xử lý",
    correctDebit: [],
    correctCredit: ["995"]
  },
  
  // 14. Xử lý nợ bằng dự phòng
  {
    id: 47,
    title: "14.1. Xử lý nợ bằng dự phòng cụ thể",
    correctDebit: ["2191"],
    correctCredit: ["2115", "2125", "2135"]
  },
  {
    id: 48,
    title: "14.2. Xử lý nợ từ tiền phát mại tài sản đảm bảo",
    correctDebit: ["4591"],
    correctCredit: ["2115", "2125", "2135"]
  },
  {
    id: 49,
    title: "14.3. Trả lại tiền thừa cho khách hàng sau phát mại",
    correctDebit: ["4591"],
    correctCredit: ["1011", "1311"]
  },
  
  // 15. Xử lý nợ bằng dự phòng chung và chi phí
  {
    id: 50,
    title: "15.1. Xử lý nợ bằng dự phòng chung",
    correctDebit: ["2192"],
    correctCredit: ["2115", "2125", "2135"]
  },
  {
    id: 51,
    title: "15.2. Xử lý nợ bằng chi phí",
    correctDebit: ["809"],
    correctCredit: ["2115", "2125", "2135"]
  },
  {
    id: 52,
    title: "15.3. Hoàn nhập dự phòng chung / cụ thể",
    correctDebit: ["2191", "2192"],
    correctCredit: ["8822"]
  },
  
  // 16. Theo dõi ngoại bảng
  {
    id: 53,
    title: "16.1. Xuất ngoại bảng lãi cho vay chưa thu được đã xử lý nợ",
    correctDebit: [],
    correctCredit: ["941"]
  },
  {
    id: 54,
    title: "16.2. Nhập ngoại bảng theo dõi nợ gốc và lãi tổn thất",
    correctDebit: ["9711", "9712"],
    correctCredit: []
  },
  {
    id: 55,
    title: "16.3. Xuất toán các khoản nợ đã xử lý rủi ro (sau 5 năm)",
    correctDebit: [],
    correctCredit: ["9711", "9712"]
  },
  
  // 17. Cho vay hợp vốn
  {
    id: 56,
    title: "17.1. Nhận tiền góp vốn từ TCTD thành viên",
    correctDebit: ["1011", "1311"],
    correctCredit: ["481"]
  },
  {
    id: 57,
    title: "17.2. Giải ngân hợp vốn (phần vốn của QTDND)",
    correctDebit: ["211", "212", "213"],
    correctCredit: ["1011", "1311"]
  },
  {
    id: 58,
    title: "17.3. Giải ngân hợp vốn (phần vốn của NHHT)",
    correctDebit: ["481"],
    correctCredit: ["1011", "1311"]
  },
  {
    id: 59,
    title: "17.4. Nhập ngoại bảng theo dõi số tiền gốc nhận từ NHHT",
    correctDebit: ["9821"],
    correctCredit: []
  },
  {
    id: 60,
    title: "17.5. Thu nợ hợp vốn (phần của QTDND)",
    correctDebit: ["1011", "1311"],
    correctCredit: ["211", "212", "213", "702"]
  },
  {
    id: 61,
    title: "17.6. Thu nợ hợp vốn (phần của NHHT)",
    correctDebit: ["1011", "1311"],
    correctCredit: ["4599"]
  },
  {
    id: 62,
    title: "17.7. Hoàn trả tiền thu nợ hợp vốn cho NHHT",
    correctDebit: ["4599"],
    correctCredit: ["1011", "1311"]
  },
  {
    id: 63,
    title: "17.8. Xuất ngoại bảng số tiền gốc thu được cho NHHT",
    correctDebit: [],
    correctCredit: ["9821"]
  }
];