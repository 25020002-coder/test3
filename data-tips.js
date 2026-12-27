/* Giải Tích 1 • v2.0 | Nạp trước script.js. Nội dung là văn bản có công thức KaTeX. */
window.GT1_TIPS = {
  // A. Khóa số trùng với typeId trong GT1_DATA.questions.
  typeHints: {
    1: {
      method: "Khoanh biểu thức trong cùng $u(x)$ rồi đạo hàm từ ngoài vào. Nếu cả cơ số và số mũ đều chứa $x$, thử lấy logarit khi cơ số dương.",
      trap: "Dễ quên nhân $u'$. Với căn bậc lẻ tại điểm làm mẫu bằng 0, kiểm tra riêng bằng định nghĩa."
    },
    2: {
      method: "Xác định biến độc lập. Với hàm ngược, đảo đạo hàm tại điểm tương ứng. Với hàm ẩn, gom các hạng chứa $y'$. Với tham số, dùng $\\frac{d}{dx}=\\frac{1}{x'(t)}\\frac{d}{dt}$ khi $x'(t)\\ne0$.",
      trap: "Khi tính $d^2f(u)$, nếu $u$ phụ thuộc vào $x$ thì còn hạng $f'(u)d^2u$."
    },
    3: {
      method: "Tại điểm ghép $a$, cho hai giới hạn một phía bằng $f(a)$. Sau đó so sánh hai giới hạn của $\\frac{f(a+h)-f(a)}{h}$ khi $h\\to0^\\pm$.",
      trap: "Liên tục chưa đủ. Hai thương sai phân phải có cùng giới hạn hữu hạn, kể cả khi công thức đạo hàm quanh $a$ dao động."
    },
    4: {
      method: "Tìm chu kỳ đạo hàm của sin, cos hoặc tách phân thức. Với tích $P_m(x)v(x)$, dùng Leibniz và dừng ở $k=\\min(m,n)$ nếu $k$ là số lần đạo hàm đa thức bậc $m$.",
      trap: "Hạng $k=0$ vẫn chứa $P_m(x)$. Mỗi lần đạo hàm $\\sin(ax+b)$ đều sinh thêm hệ số $a$."
    },
    5: {
      method: "Đặt $h=x-a$ để đưa tâm về 0. Thay biểu thức nhỏ vào khai triển mẫu rồi nhân và gom theo lũy thừa của $h$.",
      trap: "Chỉ thay trực tiếp vào Maclaurin khi đối số tiến về 0. Nếu còn chia cho $h^r$, hãy khai triển thêm $r$ bậc."
    },
    6: {
      method: "Xác định bậc của mẫu rồi khai triển tử đến hạng đầu còn lại. Nếu cần giới hạn hữu hạn, cho các hệ số bậc thấp hơn mẫu triệt tiêu. Khi tính gần đúng, chặn phần dư.",
      trap: "Hai vô cùng bé tương đương có thể triệt tiêu trong hiệu. Chẳng hạn $\\sin x-x$ bắt đầu ở bậc 3."
    },
    7: {
      method: "Tìm đúng hệ số $c_n$ của $x^n$ trong Maclaurin rồi lấy $n!c_n$. Dùng tính chẵn lẻ để loại nhanh các bậc vắng mặt.",
      trap: "Trong $x^m g(x)$ cần tìm hệ số bậc $n-m$ của $g$, nhưng vẫn nhân với $n!$."
    },
    8: {
      method: "Thử thế trước. Đưa tích hoặc hiệu vô định về thương. Với lũy thừa có cơ số dương, xét logarit. Kiểm tra điều kiện L'Hôpital trước mỗi lần đạo hàm.",
      trap: "Tính $\\frac{f'}{g'}$, tránh lấy đạo hàm của cả thương. Nếu giới hạn mới không tồn tại thì chưa thể kết luận về giới hạn ban đầu."
    },
    9: {
      method: "Chia miền xác định tại điểm $f'=0$ hoặc thiếu đạo hàm. Xét dấu $f'$ để tìm cực trị và xét sự đổi chiều cong để tìm điểm uốn.",
      trap: "Điều kiện $f''(a)=0$ chưa đủ. Ví dụ $x^4$ vẫn lồi ở cả hai phía của 0."
    },
    10: {
      method: "Xét giới hạn một phía ở biên hữu hạn. Ở từng đầu vô cực, tính $m=\\lim f(x)/x$ rồi $b=\\lim(f(x)-mx)$.",
      trap: "Mẫu bằng 0 có thể chỉ tạo lỗ hổng. Nếu $m=0$ và $b$ hữu hạn thì đó là tiệm cận ngang."
    },
    11: {
      method: "Lập miền xác định, tính giới hạn biên, tìm tiệm cận rồi lập bảng biến thiên. Dùng giao trục và cực trị để phác họa. Nếu đề yêu cầu nghiệm gần đúng, chọn điểm đầu cho Newton.",
      trap: "Đừng nối qua khoảng bị loại. Khi dùng Newton, kiểm tra mẫu khác 0 và đánh giá sai số trước khi làm tròn."
    },
    12: {
      method: "Với tham số, theo dõi cặp $(x(t),y(t))$ khi $t$ đến biên. Với đường ẩn, tách các nhánh nếu được. Khi $|x|\\to\\infty$, thử giới hạn $y/x$ rồi $y-mx$.",
      trap: "Điều kiện $x'(t)=0$ có thể chỉ cho tiếp tuyến đứng. Tiệm cận đứng đòi hỏi $|y|\\to\\infty$ khi $x$ tiến đến một số hữu hạn."
    },
    13: {
      method: "Với $r=r(\\theta)$, tìm chu kỳ, đối xứng và nghiệm $r=0$. Lập bảng góc đặc biệt rồi đổi sang $(r\\cos\\theta,r\\sin\\theta)$ để kiểm tra từng nhánh.",
      trap: "Bán kính âm đổi hướng một góc $\\pi$. Hai cặp tọa độ cực khác nhau có thể biểu diễn cùng một điểm."
    },
    14: {
      method: "Nhìn biểu thức cần cho bằng 0 và viết nó thành đạo hàm của hàm phụ $F$. Thử nhân với $e^{ax}$ nếu thấy $f'+af$. Kiểm tra $F(a)=F(b)$ cùng điều kiện trơn của Rolle.",
      trap: "Hai đầu phải bằng nhau, không nhất thiết bằng 0. Kiểm tra tính liên tục ở cả hai đầu mút."
    },
    15: {
      method: "Một hiệu giá trị gợi ý Lagrange. Với hai hiệu cần liên hệ tại cùng một điểm, chọn hai hàm rồi dùng Cauchy ở dạng nhân chéo.",
      trap: "Áp dụng Lagrange riêng cho hai hàm có thể tạo hai điểm khác nhau. Kiểm tra mẫu trước khi chia."
    },
    16: {
      method: "Dùng đổi dấu và liên tục để tìm số nghiệm tối thiểu. Giả sử có thêm nghiệm rồi dùng Rolle giữa từng cặp nghiệm liên tiếp để chặn số nghiệm tối đa.",
      trap: "Nghiệm bội chẵn có thể không làm hàm đổi dấu. Phân biệt số nghiệm phân biệt với số nghiệm tính cả bội."
    },
    17: {
      method: "Muốn chứng minh $f'(c)=k$, tìm hai giá trị đạo hàm kẹp $k$ rồi dùng Darboux. Có thể xét cực trị của $f(x)-kx$ để chứng minh trực tiếp.",
      trap: "Đạo hàm có tính chất giá trị trung gian ngay cả khi gián đoạn. Muốn dùng định lý giá trị trung gian cho hàm liên tục thì phải chứng minh tính liên tục."
    },
    18: {
      method: "Tìm điểm xảy ra dấu bằng. Lấy hiệu hai vế, hoặc lấy logarit khi hai vế dương, rồi xét dấu đạo hàm ở hai phía của điểm đó.",
      trap: "Giữ đúng miền của logarit. Khi chia cho $\\ln x$, phải tách $0<x<1$, $x=1$ và $x>1$."
    },
    19: {
      method: "Dùng tính chẵn lẻ để thu hẹp miền nếu có thể. Chuyển về hiệu và đạo hàm tới khi gặp biểu thức quen thuộc như $1-\\cos x$ hoặc $\\cosh x-1$.",
      trap: "Nhớ $(\\cosh x)'=\\sinh x$ và $(\\cos x)'=-\\sin x$. Kiểm tra dấu của $\\cos x$ khi khử mẫu."
    },
    20: {
      method: "Nhận diện đa thức Taylor ở một vế. Chọn tâm khớp hệ số rồi xét dấu hoặc chặn $f^{(n+1)}$ trên đoạn từ tâm đến $x$.",
      trap: "Xét cả dấu của $(x-a)^{n+1}$. Khi cần dấu nghiêm ngặt, kiểm tra riêng $x=a$."
    },
    21: {
      method: "Với tích dương, lấy logarit để xét tổng. Với chặn đạo hàm, thử khai triển tại một điểm chung về hai phía rồi cộng hoặc trừ để khử hạng chưa biết.",
      trap: "Các phần dư có thể ứng với các điểm khác nhau. Hãy chặn từng phần dư hoặc chứng minh có thể gộp bằng Darboux."
    }
  },

  // B. Mỗi tập có 5 thẻ. ID cố định để lưu tiến độ ôn tập.
  flashcards: [
    { id: 1, partId: 1, category: "Đạo hàm cấp cao", front: "Công thức Leibniz cho $(u\\cdot v)^{(n)}$ là gì?", back: "$(uv)^{(n)}=\\sum_{k=0}^{n}\\binom{n}{k}u^{(k)}v^{(n-k)}$, với $u^{(0)}=u$ và $v^{(0)}=v$." },
    { id: 2, partId: 1, category: "Hàm hợp", front: "Tính đạo hàm của $x^x$ khi $x>0$ bằng cách nào?", back: "Đặt $y=x^x$. Từ $\\ln y=x\\ln x$ suy ra $y'/y=1+\\ln x$, nên $y'=x^x(1+\\ln x)$." },
    { id: 3, partId: 1, category: "Hàm ngược", front: "Nếu $f(2)=5$ và $f'(2)=3$, đạo hàm của hàm ngược khả vi tại 5 bằng bao nhiêu?", back: "$(f^{-1})'(5)=1/f'(2)=1/3$. Lấy đạo hàm của $f$ tại đầu vào 2." },
    { id: 4, partId: 1, category: "Khả vi", front: "Vì sao $f(x)=|x|$ liên tục nhưng không khả vi tại 0?", back: "Thương $|h|/h$ có giới hạn trái $-1$ và giới hạn phải $1$." },
    { id: 5, partId: 1, category: "Vi phân", front: "Dùng vi phân tại 4 để ước lượng $\\sqrt{4{,}04}$.", back: "Với $f(x)=\\sqrt{x}$, ta có $f'(4)=1/4$. Do đó $\\sqrt{4{,}04}\\approx2+0{,}04/4=2{,}01$." },

    { id: 6, partId: 2, category: "Maclaurin", front: "Ba hạng khác 0 đầu tiên của $\\sin x$ gần 0 là gì?", back: "$\\sin x=x-\\frac{x^3}{6}+\\frac{x^5}{120}+o(x^5)$ khi $x\\to0$." },
    { id: 7, partId: 2, category: "Giới hạn", front: "Tính $\\lim_{x\\to0}\\frac{\\ln(1+x)-x}{x^2}$.", back: "Vì $\\ln(1+x)=x-x^2/2+o(x^2)$, giới hạn bằng $-1/2$." },
    { id: 8, partId: 2, category: "Hệ số Taylor", front: "Cho $f(x)=e^{x^2}$. Tính $f^{(6)}(0)$ mà không đạo hàm liên tiếp.", back: "Hạng $x^6$ đến từ $(x^2)^3/3!$. Vậy $f^{(6)}(0)=6!/3!=120$." },
    { id: 9, partId: 2, category: "L'Hôpital", front: "Đưa $\\lim_{x\\to0^+}x\\ln x$ về thương vô định thế nào?", back: "Viết $\\frac{\\ln x}{1/x}$. Tỉ số đạo hàm bằng $\\frac{1/x}{-1/x^2}=-x\\to0$, nên giới hạn bằng 0." },
    { id: 10, partId: 2, category: "Sai số Taylor", front: "Trên $[0,0{,}1]$, dùng $1+x+x^2/2$ thay $e^x$ thì sai số tối đa được chặn thế nào?", back: "Đạo hàm cấp ba không vượt $e^{0{,}1}$. Do đó $|R_2|\\le e^{0{,}1}(0{,}1)^3/6<0{,}000185$." },

    { id: 11, partId: 3, category: "Cực trị", front: "Nếu $f$ liên tục tại $a$ và $f'$ đổi từ dương sang âm qua $a$ thì sao?", back: "Hàm đạt cực đại địa phương tại $a$, kể cả khi $f'(a)$ không tồn tại. Ví dụ $-|x|$ tại 0." },
    { id: 12, partId: 3, category: "Điểm uốn", front: "Trong hai hàm $x^3$ và $x^4$, hàm nào có điểm uốn tại 0?", back: "Chỉ $x^3$ vì $6x$ đổi dấu qua 0, còn $12x^2$ luôn không âm." },
    { id: 13, partId: 3, category: "Tiệm cận", front: "Tìm tiệm cận xiên của $y=\\frac{x^2+1}{x-1}$.", back: "Chia được $y=x+1+\\frac{2}{x-1}$. Số hạng cuối tiến về 0 ở hai đầu vô cực nên tiệm cận là $y=x+1$." },
    { id: 14, partId: 3, category: "Tham số", front: "Với $x=t^2$, $y=t^3$, tính $d^2y/dx^2$ tại $t=1$.", back: "Gần 1, $dy/dx=3t/2$. Chia đạo hàm theo $t$ của kết quả cho $2t$ được $3/(4t)$, bằng $3/4$ tại 1." },
    { id: 15, partId: 3, category: "Tọa độ cực", front: "Đường $r=2\\cos\\theta$ là đường gì?", back: "Nhân với $r$ được $x^2+y^2=2x$. Đây là đường tròn $(x-1)^2+y^2=1$." },

    { id: 16, partId: 4, category: "Fermat", front: "Tại sao cực tiểu của $f(x)=x$ trên $[0,1]$ không buộc $f'(0)=0$?", back: "Điểm 0 là đầu mút. Fermat yêu cầu cực trị tại điểm trong và hàm khả vi tại đó." },
    { id: 17, partId: 4, category: "Rolle", front: "Hàm khả vi trên $\\mathbb R$ có 4 nghiệm phân biệt. Đạo hàm có ít nhất mấy nghiệm phân biệt?", back: "Ít nhất 3. Mỗi khoảng mở giữa hai nghiệm liên tiếp chứa một nghiệm của $f'$ theo Rolle." },
    { id: 18, partId: 4, category: "Lagrange", front: "Nếu $f$ liên tục trên $[1,4]$ và $|f'|\\le2$ trên $(1,4)$ thì $|f(4)-f(1)|$ lớn nhất có thể là bao nhiêu?", back: "Theo Lagrange, $|f(4)-f(1)|=3|f'(c)|\\le6$. Hàm $f(x)=2x$ đạt dấu bằng." },
    { id: 19, partId: 4, category: "Cauchy", front: "Với $f,g$ liên tục trên $[a,b]$, khả vi trong $(a,b)$, viết kết luận Cauchy không dùng phép chia.", back: "Tồn tại $c\\in(a,b)$ sao cho $[f(b)-f(a)]g'(c)=[g(b)-g(a)]f'(c)$." },
    { id: 20, partId: 4, category: "Darboux", front: "Hàm khả vi trên $\\mathbb R$ có $f'(1)=-2$, $f'(3)=5$. Có chắc $f'(c)=1$ ở giữa?", back: "Có. Vì $-2<1<5$, Darboux cho một $c\\in(1,3)$ dù chưa biết $f'$ có liên tục hay không." },

    { id: 21, partId: 5, category: "Hàm mũ", front: "Chứng minh nhanh $e^x\\ge1+x$ trên $\\mathbb R$.", back: "Đặt $h(x)=e^x-1-x$. Vì $h'=e^x-1$ đổi từ âm sang dương tại 0, giá trị nhỏ nhất là $h(0)=0$." },
    { id: 22, partId: 5, category: "Logarit", front: "Với $x\\ge0$, kẹp $\\ln(1+x)$ giữa hai đa thức bậc 2 và 1 thế nào?", back: "$x-x^2/2\\le\\ln(1+x)\\le x$. Đạo hàm của hiệu giữa vế giữa và cận dưới bằng $x^2/(1+x)\\ge0$." },
    { id: 23, partId: 5, category: "Lượng giác", front: "Vì sao $\\sin x\\ge 2x/\\pi$ trên $[0,\\pi/2]$?", back: "Vì $(\\sin x)''=-\\sin x\\le0$, đồ thị nằm trên hoặc trùng dây cung nối hai đầu đoạn." },
    { id: 24, partId: 5, category: "Bernoulli", front: "Khi $0<\\alpha<1$ và $x>-1$, so sánh $(1+x)^\\alpha$ với $1+\\alpha x$.", back: "Hàm lũy thừa này lõm nghiêm ngặt nên $(1+x)^\\alpha\\le1+\\alpha x$. Dấu bằng chỉ tại $x=0$." },
    { id: 25, partId: 5, category: "AM–GM", front: "Với $a_i>0$ và $A=\\frac1n\\sum_{i=1}^n a_i$, dùng $\\ln t\\le t-1$ thế nào để suy ra AM–GM?", back: "Thay $t=a_i/A$ rồi cộng được $\\sum_{i=1}^n\\ln(a_i/A)\\le0$. Suy ra $\\prod_{i=1}^n a_i\\le A^n$, bằng nhau khi mọi $a_i=A$." }
  ],

  // C. Mỗi mục có thể hiển thị độc lập trong bảng tra cứu.
  formulaGroups: [
    { title: "Tập 1: Đạo hàm, Vi phân & Leibniz", items: [
      "Định nghĩa $f'(a)=\\lim_{h\\to0}\\frac{f(a+h)-f(a)}{h}$ nếu giới hạn hữu hạn.",
      "$(uv)'=u'v+uv'$ và $(u/v)'=\\frac{u'v-uv'}{v^2}$ khi $v\\ne0$.",
      "Hàm hợp $(f(u))'=f'(u)u'$. Khi $u>0$, $(u^v)'=u^v(v'\\ln u+vu'/u)$.",
      "Hàm ngược khả vi với $b=f(a)$ và $f'(a)\\ne0$ có $(f^{-1})'(b)=1/f'(a)$.",
      "Hàm ẩn $F(x,y)=0$ với $F$ lớp $C^1$ và $F_y\\ne0$ cho $y'=-F_x/F_y$.",
      "Với $x$ độc lập, $d^ny=f^{(n)}(x)(dx)^n$ và $f(x+h)=f(x)+hf'(x)+o(h)$ khi $h\\to0$.",
      "$d^2f(u)=f''(u)(du)^2+f'(u)d^2u$.",
      "Leibniz $(uv)^{(n)}=\\sum_{k=0}^n\\binom nk u^{(k)}v^{(n-k)}$.",
      "$(e^{ax})^{(n)}=a^ne^{ax}$ và $(\\sin(ax+b))^{(n)}=a^n\\sin(ax+b+n\\pi/2)$.",
      "Với $x+a>0$ và $n\\ge1$, $(\\ln(x+a))^{(n)}=\\frac{(-1)^{n-1}(n-1)!}{(x+a)^n}$."
    ] },
    { title: "Tập 2: Khai triển Maclaurin & L'Hôpital", items: [
      "Taylor tại $a$ cho $f\\in C^{n+1}$ gần $a$ có $f(x)=\\sum_{k=0}^n\\frac{f^{(k)}(a)}{k!}(x-a)^k+R_n(x)$.",
      "Phần dư Lagrange $R_n(x)=\\frac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}$ với $c$ giữa $a$ và $x$ khi $x\\ne a$.",
      "Nếu $c_n$ là hệ số của $x^n$ trong đa thức Maclaurin thì $f^{(n)}(0)=n!c_n$.",
      "Khi $x\\to0$, $e^x=1+x+\\frac{x^2}{2}+\\frac{x^3}{6}+o(x^3)$.",
      "Khi $x\\to0$, $\\ln(1+x)=x-\\frac{x^2}{2}+\\frac{x^3}{3}-\\frac{x^4}{4}+o(x^4)$.",
      "Khi $x\\to0$, $\\sin x=x-\\frac{x^3}{6}+\\frac{x^5}{120}+o(x^5)$.",
      "Khi $x\\to0$, $\\cos x=1-\\frac{x^2}{2}+\\frac{x^4}{24}+o(x^4)$.",
      "Khi $x\\to0$, $(1+x)^\\alpha=1+\\alpha x+\\frac{\\alpha(\\alpha-1)}{2}x^2+o(x^2)$.",
      "Khi $x\\to0$, $\\tan x=x+x^3/3+o(x^3)$ và $\\arctan x=x-x^3/3+o(x^3)$.",
      "L'Hôpital cho dạng $0/0$ hoặc $\\infty/\\infty$. Nếu $f,g$ khả vi trên khoảng đang xét hướng tới điểm giới hạn, $g'\\ne0$ và $\\lim f'/g'=L$ hữu hạn hoặc vô hạn thì $\\lim f/g=L$.",
      "Với $u>0$, $u^v=\\exp(v\\ln u)$. Nếu $v\\ln u\\to L\\in\\mathbb R$ thì $u^v\\to e^L$."
    ] },
    { title: "Tập 3: Cực trị, Tiệm cận, Tham số & Cực", items: [
      "Trên một khoảng, $f'>0$ cho hàm đồng biến, $f'<0$ cho hàm nghịch biến.",
      "Tại điểm liên tục, $f'$ đổi dấu $+\\to-$ cho cực đại, $-\\to+$ cho cực tiểu.",
      "Nếu $f'(a)=0$ thì $f''(a)>0$ cho cực tiểu, $f''(a)<0$ cho cực đại. Nếu $f''(a)=0$ cần xét thêm.",
      "Với đồ thị trơn qua $a$, nếu $f''$ đổi dấu qua $a$ thì $(a,f(a))$ là điểm uốn.",
      "Tiệm cận đứng $x=a$ nếu ít nhất một giới hạn một phía tại $a$ là $+\\infty$ hoặc $-\\infty$.",
      "Xét riêng $x\\to+\\infty$ và $x\\to-\\infty$. Nếu $m=\\lim f(x)/x$ và $b=\\lim(f(x)-mx)$ hữu hạn thì $y=mx+b$ là đường tiệm cận, ngang khi $m=0$.",
      "Với $x'(t)\\ne0$, $\\frac{dy}{dx}=\\frac{y'}{x'}$ và $\\frac{d^2y}{dx^2}=\\frac{y''x'-y'x''}{(x')^3}$, các dấu phẩy ở vế phải chỉ đạo hàm theo $t$.",
      "Tọa độ cực $x=r\\cos\\theta$, $y=r\\sin\\theta$, $x^2+y^2=r^2$.",
      "Với $r'=dr/d\\theta$, $\\frac{dy}{dx}=\\frac{r'\\sin\\theta+r\\cos\\theta}{r'\\cos\\theta-r\\sin\\theta}$ khi mẫu khác 0.",
      "Newton $x_{k+1}=x_k-\\frac{f(x_k)}{f'(x_k)}$ khi $f'(x_k)\\ne0$. Nếu $|f'|\\ge m>0$ giữa $x_k$ và nghiệm $\\xi$, với $f$ khả vi trên cả đoạn, thì $|x_k-\\xi|\\le |f(x_k)|/m$."
    ] },
    { title: "Tập 4: Fermat, Rolle, Lagrange, Cauchy, Darboux", items: [
      "Fermat. Nếu $c$ là điểm cực trị trong miền mở và $f$ khả vi tại $c$ thì $f'(c)=0$.",
      "Rolle. Nếu $f$ liên tục trên $[a,b]$, khả vi trên $(a,b)$ và $f(a)=f(b)$ thì có $c\\in(a,b)$ với $f'(c)=0$.",
      "Hàm phụ $(e^{kx}f(x))'=e^{kx}(f'(x)+kf(x))$. Dùng Rolle nếu hàm phụ thỏa các giả thiết.",
      "Lagrange. Nếu $f$ liên tục trên $[a,b]$, khả vi trên $(a,b)$ thì có $c\\in(a,b)$ với $f(b)-f(a)=f'(c)(b-a)$.",
      "Nếu $f$ thỏa giả thiết Lagrange và $m\\le f'\\le M$ trong $(a,b)$ thì $m(b-a)\\le f(b)-f(a)\\le M(b-a)$.",
      "Cauchy. Nếu $f,g$ liên tục trên $[a,b]$, khả vi trên $(a,b)$ thì có $c\\in(a,b)$ với $[f(b)-f(a)]g'(c)=[g(b)-g(a)]f'(c)$.",
      "Darboux. Nếu $f$ khả vi trên khoảng chứa $[a,b]$ và $k$ nằm giữa và khác cả hai giá trị $f'(a)$ và $f'(b)$ thì có $c\\in(a,b)$ với $f'(c)=k$.",
      "Rolle lặp. Nếu $f$ khả vi $n$ lần trên một khoảng và có $n+1$ nghiệm phân biệt thì $f^{(n)}$ có ít nhất một nghiệm trong khoảng đó."
    ] },
    { title: "Tập 5: Bất đẳng thức giải tích kinh điển", items: [
      "Với $x\\in\\mathbb R$, $e^x\\ge1+x$. Dấu bằng chỉ khi $x=0$.",
      "Với $t>0$, $\\ln t\\le t-1$. Dấu bằng chỉ khi $t=1$.",
      "Với $x\\ge0$, $x-x^2/2\\le\\ln(1+x)\\le x$.",
      "Bernoulli. Với $x>-1$, $(1+x)^\\alpha\\ge1+\\alpha x$ nếu $\\alpha\\ge1$ hoặc $\\alpha\\le0$. Đổi chiều khi $0<\\alpha<1$.",
      "Với $0<x<\\pi/2$, $\\sin x<x<\\tan x$ và $\\sin x\\ge2x/\\pi$.",
      "Với $x>0$, $\\tanh x<x<\\sinh x$.",
      "Với $x>0$ và $n\\ge0$ nguyên, $e^x>\\sum_{k=0}^n x^k/k!$ vì phần dư Lagrange dương.",
      "Nếu $f\\in C^{n+1}$ và $|f^{(n+1)}|\\le M$ trên đoạn từ $a$ đến $x$ thì $|R_n(x)|\\le\\frac{M|x-a|^{n+1}}{(n+1)!}$.",
      "Nếu $f$ lồi và khả vi trên một khoảng thì $f(x)\\ge f(a)+f'(a)(x-a)$ với $a,x$ thuộc khoảng đó. Đổi chiều nếu $f$ lõm.",
      "AM–GM cho $a_i\\ge0$ và $n\\ge1$ nguyên có $\\frac1n\\sum_{i=1}^n a_i\\ge\\sqrt[n]{\\prod_{i=1}^n a_i}$. Dấu bằng khi và chỉ khi mọi $a_i$ bằng nhau."
    ] }
  ]
};

