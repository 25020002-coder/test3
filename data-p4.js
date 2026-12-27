/* Tập 4/5: Định lý Fermat, Rolle, Lagrange, Cauchy, Darboux & Số nghiệm phương trình (Câu 186 – Câu 235) */
window.GT1_DATA = window.GT1_DATA || { parts: [], questions: [] };

window.GT1_DATA.parts.push({
  partId: 4,
  title: "Tập 4/5: Định lý Fermat, Rolle, Lagrange, Cauchy, Darboux & Số nghiệm phương trình",
  theoryHtml:
    "<h3>1.1 Các định lý giá trị trung bình cơ bản</h3>" +
    "<ul>" +
    "<li><strong>Định lý Fermat:</strong> Nếu $f(x)$ đạt cực trị địa phương tại điểm trong $c\\in(a,b)$ và khả vi tại $c$ thì $f'(c)=0$.</li>" +
    "<li><strong>Định lý Rolle:</strong> Nếu $f(x)$ liên tục trên $[a,b]$, khả vi trên $(a,b)$ và $f(a)=f(b)$ thì tồn tại ít nhất một điểm $c\\in(a,b)$ sao cho $f'(c)=0$.</li>" +
    "<li><strong>Định lý Lagrange (Công thức số gia hữu hạn):</strong> Nếu $f(x)$ liên tục trên $[a,b]$ và khả vi trên $(a,b)$ thì tồn tại $c\\in(a,b)$ sao cho: $$f(b)-f(a)=f'(c)(b-a).$$</li>" +
    "<li><strong>Định lý Cauchy (Giá trị trung bình tổng quát):</strong> Nếu $f,g$ liên tục trên $[a,b]$, khả vi trên $(a,b)$ và $g'(x)\\ne 0$ với mọi $x\\in(a,b)$ thì tồn tại $c\\in(a,b)$ sao cho: $$\\frac{f(b)-f(a)}{g(b)-g(a)}=\\frac{f'(c)}{g'(c)}.$$</li>" +
    "<li><strong>Định lý Darboux:</strong> Nếu $f$ khả vi trên khoảng mở $I$ thì đạo hàm $f'$ có tính chất giá trị trung gian (nếu $f'(a)<\\lambda<f'(b)$ thì tồn tại $c$ giữa $a,b$ sao cho $f'(c)=\\lambda$, dù $f'$ không nhất thiết liên tục).</li>" +
    "</ul>" +
    "<h3>1.2 Kỹ thuật xây dựng hàm phụ thường dùng</h3>" +
    "<ul class=\"formulas\">" +
    "<li>$\\alpha f(c)+f'(c)=0$<br>→ Xét $h(x)=e^{\\alpha x}f(x)$</li>" +
    "<li>$g'(c)f(c)+f'(c)=0$<br>→ Xét $h(x)=e^{g(x)}f(x)$</li>" +
    "<li>$f(c)+f''(c)-2f'(c)=0$<br>→ Xét $h(x)=e^{-x}f(x)$ (Rolle 2 lần)</li>" +
    "<li>$a_0 c^n+a_1 c^{n-1}+\\cdots+a_n=0$<br>→ Xét $Q(x)=\\dfrac{a_0}{n+1}x^{n+1}+\\cdots+a_n x$</li>" +
    "<li>$f(c)-cf'(c)=\\dfrac{bf(a)-af(b)}{b-a}$<br>→ Dùng Cauchy cho $u(x)=\\dfrac{f(x)}{x}$, $v(x)=\\dfrac{1}{x}$</li>" +
    "</ul>"
});

window.GT1_DATA.questions.push(
  /* ---------- Dạng 14: Câu 186 – Câu 195 (Trung bình – Khá) ---------- */
  {
    id: 186,
    partId: 4,
    typeId: 14,
    typeName: "Dạng 14: Ứng dụng định lý Rolle và xây dựng hàm phụ",
    difficulty: "trung-binh",
    question: "Cho $f$ liên tục trên $[a,b]$, khả vi trên $(a,b)$ và $f(a)=f(b)=0$. Chứng minh với mọi $\\alpha\\in\\mathbb{R}$, tồn tại $c\\in(a,b)$ sao cho $\\alpha f(c)+f'(c)=0$.",
    solution: "Xét hàm phụ $h(x)=e^{\\alpha x}f(x)$ trên $[a,b]$. Vì $h(a)=h(b)=0$, theo định lý Rolle tồn tại $c\\in(a,b)$ sao cho:\n$$h'(c)=e^{\\alpha c}(\\alpha f(c)+f'(c))=0 \\Rightarrow \\alpha f(c)+f'(c)=0.$$"
  },
  {
    id: 187,
    partId: 4,
    typeId: 14,
    typeName: "Dạng 14: Ứng dụng định lý Rolle và xây dựng hàm phụ",
    difficulty: "trung-binh",
    question: "Cho $f,g$ liên tục trên $[a,b]$, khả vi trên $(a,b)$ và $f(a)=f(b)=0$. Chứng minh tồn tại $c\\in(a,b)$ sao cho $g'(c)f(c)+f'(c)=0$.",
    solution: "Tương tự Câu 186, xét $h(x)=e^{g(x)}f(x)$ trên $[a,b]$. Ta có $h(a)=h(b)=0 \\Rightarrow \\exists c\\in(a,b)$:\n$$h'(c)=e^{g(c)}(g'(c)f(c)+f'(c))=0 \\Rightarrow g'(c)f(c)+f'(c)=0.$$"
  },
  {
    id: 188,
    partId: 4,
    typeId: 14,
    typeName: "Dạng 14: Ứng dụng định lý Rolle và xây dựng hàm phụ",
    difficulty: "trung-binh",
    question: "Giả sử $a_0,a_1,\\dots,a_n\\in\\mathbb{R}$ thỏa mãn $\\frac{a_0}{n+1}+\\frac{a_1}{n}+\\cdots+\\frac{a_{n-1}}{2}+a_n=0$. Chứng minh đa thức $P(x)=a_0 x^n+a_1 x^{n-1}+\\cdots+a_n$ có ít nhất một nghiệm trong $(0,1)$.",
    solution: "Xét $Q(x)=\\frac{a_0}{n+1}x^{n+1}+\\frac{a_1}{n}x^n+\\cdots+a_n x$. Ta có $Q(0)=Q(1)=0$.\nTheo định lý Rolle, $\\exists c\\in(0,1)$ sao cho $Q'(c)=P(c)=0$."
  },
  {
    id: 189,
    partId: 4,
    typeId: 14,
    typeName: "Dạng 14: Ứng dụng định lý Rolle và xây dựng hàm phụ",
    difficulty: "kha",
    question: "Giả sử $a_0,a_1,\\dots,a_n\\in\\mathbb{R}$ thỏa mãn $\\frac{a_0}{1}+\\frac{2a_1}{2}+\\frac{2^2 a_2}{3}+\\cdots+\\frac{2^n a_n}{n+1}=0$. Chứng minh hàm số $f(x)=a_n\\ln^n x+\\cdots+a_1\\ln x+a_0$ có ít nhất một nghiệm trong $(1,e^2)$.",
    solution: "Xét $h(x)=\\frac{a_n}{n+1}\\ln^{n+1}x+\\cdots+\\frac{a_1}{2}\\ln^2 x+a_0\\ln x$ trên $[1,e^2]$.\nTa có $h(1)=0$ và $h(e^2)=2\\left(a_0+\\frac{2a_1}{2}+\\cdots+\\frac{2^n a_n}{n+1}\\right)=0$.\nTheo định lý Rolle, $\\exists c\\in(1,e^2)$ sao cho $h'(c)=\\frac{f(c)}{c}=0 \\Rightarrow f(c)=0$."
  },
  {
    id: 190,
    partId: 4,
    typeId: 14,
    typeName: "Dạng 14: Ứng dụng định lý Rolle và xây dựng hàm phụ",
    difficulty: "trung-binh",
    question: "Cho $f$ khả vi liên tục trên $[a,b]$, khả vi cấp hai trên $(a,b)$ và $f(a)=f'(a)=f(b)=0$. Chứng minh tồn tại $x_1\\in(a,b)$ sao cho $f''(x_1)=0$.",
    solution: "Áp dụng định lý Rolle cho $f$ trên $[a,b]$ ta có $\\exists c\\in(a,b): f'(c)=0$.\nÁp dụng tiếp định lý Rolle cho $f'$ trên $[a,c]$ (vì $f'(a)=f'(c)=0$) ta có $\\exists x_1\\in(a,c)\\subset(a,b)$ sao cho $f''(x_1)=0$."
  },
  {
    id: 191,
    partId: 4,
    typeId: 14,
    typeName: "Dạng 14: Ứng dụng định lý Rolle và xây dựng hàm phụ",
    difficulty: "kha",
    question: "Cho $f\\in C^2([a,b])$ có ít nhất ba nghiệm phân biệt trong $[a,b]$. Chứng minh phương trình $f(x)+f''(x)=2f'(x)$ có ít nhất một nghiệm trong $(a,b)$.",
    solution: "Xét $h(x)=e^{-x}f(x)$ có ít nhất $3$ nghiệm phân biệt trong $[a,b]$.\nTheo định lý Rolle, $h'(x)=e^{-x}(f'(x)-f(x))$ có ít nhất $2$ nghiệm, và $h''(x)=e^{-x}(f''(x)-2f'(x)+f(x))$ có ít nhất $1$ nghiệm trong $(a,b)$."
  },
  {
    id: 192,
    partId: 4,
    typeId: 14,
    typeName: "Dạng 14: Ứng dụng định lý Rolle và xây dựng hàm phụ",
    difficulty: "kha",
    question: "Cho $f_1,\\dots,f_n$ và $g_1,\\dots,g_n$ liên tục trên $[a,b]$, khả vi trên $(a,b)$ với $g_k(a)\\ne g_k(b)$ ($\\forall k$). Chứng minh tồn tại $c\\in(a,b)$ sao cho:\n$$\\sum_{k=1}^{n}f'_k(c)=\\sum_{k=1}^{n}g'_k(c)\\frac{f_k(b)-f_k(a)}{g_k(b)-g_k(a)}.$$",
    solution: "Áp dụng định lý Rolle cho hàm phụ trên $[a,b]$:\n$$h(x)=\\sum_{k=1}^{n}\\left(f_k(x)-f_k(a)-(g_k(x)-g_k(a))\\frac{f_k(b)-f_k(a)}{g_k(b)-g_k(a)}\\right).$$\nDễ kiểm tra $h(a)=h(b)=0$, nên $\\exists c\\in(a,b)$ thỏa $h'(c)=0$, suy ra đpcm."
  },
  {
    id: 193,
    partId: 4,
    typeId: 14,
    typeName: "Dạng 14: Ứng dụng định lý Rolle và xây dựng hàm phụ",
    difficulty: "kha",
    question: "Cho $f,g,h$ liên tục trên $[a,b]$ và khả vi trên $(a,b)$. Đặt:\n$$F(x)=\\det\\begin{pmatrix} f(x) & g(x) & h(x) \\\\ f(a) & g(a) & h(a) \\\\ f(b) & g(b) & h(b) \\end{pmatrix}.$$\nChứng minh $\\exists c\\in(a,b)$ sao cho $F'(c)=0$, từ đó suy ra định lý Lagrange và Cauchy.",
    solution: "Vì định thức có hai hàng giống nhau tại $x=a$ và $x=b$ nên $F(a)=F(b)=0$. Theo định lý Rolle, $\\exists c\\in(a,b)$ sao cho $F'(c)=0$.\n• Chọn $g(x)=x, h(x)=1$ thu được định lý Lagrange.\n• Chọn $h(x)=1$ thu được định lý Cauchy."
  },
  {
    id: 194,
    partId: 4,
    typeId: 14,
    typeName: "Dạng 14: Ứng dụng định lý Rolle và xây dựng hàm phụ",
    difficulty: "kha",
    question: "Chứng minh rằng nếu $f$ khả vi trên $[a,b]$ thỏa $f(a)=f(b)=0$ và $f'_+(a)>0$, $f'_-(b)>0$ thì tồn tại $c\\in(a,b)$ sao cho $f(c)=0$ và $f'(c)\\le 0$.",
    solution: "Do $f'_+(a)>0$, $f'_-(b)>0$ và $f(a)=f(b)=0$ nên $f>0$ gần $a$ và $f<0$ gần $b$.\nĐặt $c=\\inf\\{x\\in(a,b): f(x)=0\\}\\in(a,b)$. Do tính liên tục ta có $f(c)=0$ và $f(x)>0$ trên $(a,c)$.\nSuy ra $f'(c)=\\lim_{h\\to 0^-}\\frac{f(c+h)}{h}\\le 0$."
  },
  {
    id: 195,
    partId: 4,
    typeId: 14,
    typeName: "Dạng 14: Ứng dụng định lý Rolle và xây dựng hàm phụ",
    difficulty: "kho",
    question: "Cho $f\\in C([a,b])$ thỏa $f(a)=f(b)$ và tồn tại $f'_-$ trên $(a,b)$. Chứng minh $\\inf_{x\\in(a,b)}f'_-(x)\\le 0\\le \\sup_{x\\in(a,b)}f'_-(x)$.",
    solution: "Nếu $f$ là hàm hằng thì hiển nhiên. Nếu không, không mất tổng quát giả sử $f(a)=f(b)=0$ và $\\exists x_1\\in(a,b): f(x_1)>0$.\nChọn $0<k<f(x_1)$ và đặt $c=\\sup\\{x\\in(a,b): f(x)>k\\}\\in(a,b)$. Khi đó $f(c)=k$ và với $x<c$ đủ gần $c$ tồn tại điểm cho $f(x)>k$, dẫn đến $f'_-(c)\\le 0 \\Rightarrow \\inf f'_-\\le 0$. Tương tự xét $c'=\\inf\\{x\\in(a,b): f(x)>k\\}$ suy ra $\\sup f'_-\\ge 0$."
  },

  /* ---------- Dạng 15: Câu 196 – Câu 208 (Khá) ---------- */
  {
    id: 196,
    partId: 4,
    typeId: 15,
    typeName: "Dạng 15: Ứng dụng định lý Lagrange và Cauchy",
    difficulty: "trung-binh",
    question: "Cho $f(x)=\\begin{cases} \\dfrac{3-x^2}{2} & (0\\le x\\le 1), \\\\ \\dfrac{1}{x} & (x>1). \\end{cases}$ Xác định giá trị trung gian $c$ trong định lý Lagrange cho hàm số $f$ trên đoạn $[0,2]$.",
    solution: "Kiểm tra $f$ liên tục tại $x=1$ và $f'_+(1)=f'_-(1)=-1$ nên $f$ khả vi trên $[0,2]$.\nTa có $\\frac{f(2)-f(0)}{2-0}=\\frac{1/2-3/2}{2}=-\\frac{1}{2}$.\nGiải $f'(c)=-\\frac{1}{2}$: trên $(0,1)$ có $-c=-\\frac{1}{2}\\Rightarrow c=\\frac{1}{2}$; trên $(1,2)$ có $-\\frac{1}{c^2}=-\\frac{1}{2}\\Rightarrow c=\\sqrt{2}$."
  },
  {
    id: 197,
    partId: 4,
    typeId: 15,
    typeName: "Dạng 15: Ứng dụng định lý Lagrange và Cauchy",
    difficulty: "trung-binh",
    question: "Cho $f$ liên tục trên $[0,2]$, khả vi cấp hai trên $(0,2)$ và $f(0)=0, f(1)=1, f(2)=2$. Chứng minh tồn tại $x_0\\in(0,2)$ sao cho $f''(x_0)=0$.",
    solution: "Dùng định lý Lagrange trên $[0,1]$ và $[1,2]$ được $x_1\\in(0,1)$ và $x_2\\in(1,2)$ thỏa $f'(x_1)=f'(x_2)=1$.\nDùng định lý Rolle cho $f'$ trên $[x_1,x_2]$ suy ra $\\exists x_0\\in(x_1,x_2)\\subset(0,2)$ sao cho $f''(x_0)=0$."
  },
  {
    id: 198,
    partId: 4,
    typeId: 15,
    typeName: "Dạng 15: Ứng dụng định lý Lagrange và Cauchy",
    difficulty: "kha",
    question: "Cho $f$ liên tục trên $[a,b]$ và khả vi trên $(a,b)$. Chứng minh nếu $f$ không là hàm tuyến tính thì tồn tại $x_1,x_2\\in(a,b)$ sao cho $f'(x_1)<\\frac{f(b)-f(a)}{b-a}<f'(x_2)$.",
    solution: "Vì $f$ không tuyến tính nên $\\exists c\\in(a,b)$ sao cho $f(c)\\ne f(a)+\\frac{f(b)-f(a)}{b-a}(c-a)$.\nKhông mất tổng quát giả sử vế trái nhỏ hơn, khi đó $\\frac{f(c)-f(a)}{c-a}<\\frac{f(b)-f(a)}{b-a}<\\frac{f(b)-f(c)}{b-c}$.\nÁp dụng định lý Lagrange trên $[a,c]$ và $[c,b]$ suy ra tồn tại $x_1\\in(a,c), x_2\\in(c,b)$ thỏa đpcm."
  },
  {
    id: 199,
    partId: 4,
    typeId: 15,
    typeName: "Dạng 15: Ứng dụng định lý Lagrange và Cauchy",
    difficulty: "kha",
    question: "Cho $f\\in C([0,1])$, khả vi trên $(0,1)$ thỏa $f(0)=f(1)=0$ và tồn tại $x_0\\in(0,1)$ sao cho $f(x_0)=1$. Chứng minh tồn tại $c\\in(0,1)$ sao cho $|f'(c)|>2$.",
    solution: "• Nếu $x_0\\ne\\frac{1}{2}$ thì một trong hai đoạn $[0,x_0]$ hoặc $[x_0,1]$ có độ dài $<\\frac{1}{2}$; áp dụng Lagrange trên đoạn đó được $|f'(c)|>2$.\n• Nếu $x_0=\\frac{1}{2}$: nếu $f$ không tuyến tính trên $[0,\\frac{1}{2}]$ thì áp dụng Câu 198 suy ra $\\exists c: f'(c)>2$. Nếu $f(x)=2x$ trên $[0,\\frac{1}{2}]$ thì $f'(\\frac{1}{2})=2>0 \\Rightarrow \\exists x_1>\\frac{1}{2}$ có $f(x_1)>1$; dùng Lagrange trên $[x_1,1]$ được $|f'(c)|=\\frac{f(x_1)}{1-x_1}>2$."
  },
  {
    id: 200,
    partId: 4,
    typeId: 15,
    typeName: "Dạng 15: Ứng dụng định lý Lagrange và Cauchy",
    difficulty: "kha",
    question: "Cho $f\\in C([a,b])$ ($a>0$), khả vi trên $(a,b)$. Chứng minh tồn tại $c\\in(a,b)$ sao cho:\n$$\\frac{bf(a)-af(b)}{b-a}=f(c)-cf'(c).$$",
    solution: "Áp dụng định lý Cauchy cho $u(x)=\\frac{f(x)}{x}$ và $v(x)=\\frac{1}{x}$ trên $[a,b]$:\n$$\\frac{f(b)/b-f(a)/a}{1/b-1/a}=\\frac{(cf'(c)-f(c))/c^2}{-1/c^2}=f(c)-cf'(c).$$\nRút gọn vế trái ta được $\\frac{bf(a)-af(b)}{b-a}=f(c)-cf'(c)$."
  },
  {
    id: 201,
    partId: 4,
    typeId: 15,
    typeName: "Dạng 15: Ứng dụng định lý Lagrange và Cauchy",
    difficulty: "kha",
    question: "Cho $f\\in C([a,b])$ ($a\\ge 0$), khả vi trên $(a,b)$. Chứng minh tồn tại $x_1,x_2,x_3\\in(a,b)$ sao cho:\n$$f'(x_1)=(b+a)\\frac{f'(x_2)}{2x_2}=(b^2+ab+a^2)\\frac{f'(x_3)}{3x_3^2}.$$",
    solution: "Áp dụng định lý Cauchy trên $[a,b]$ lần lượt cho ba cặp hàm $(f(x),x)$, $(f(x),x^2)$ và $(f(x),x^3)$, mọi biểu thức đều bằng $\\frac{f(b)-f(a)}{b-a}$, suy ra đpcm."
  },
  {
    id: 202,
    partId: 4,
    typeId: 15,
    typeName: "Dạng 15: Ứng dụng định lý Lagrange và Cauchy",
    difficulty: "kha",
    question: "Chứng minh các hàm số $\\ln(1+x)$, $\\ln(1+x^2)$ và $\\arctan x$ liên tục đều trên $[0,+\\infty)$.",
    solution: "Đạo hàm của cả 3 hàm đều có trị tuyệt đối $\\le 1$ trên $[0,+\\infty)$:\n• $\\left|\\frac{1}{1+x}\\right|\\le 1$, $\\left|\\frac{2x}{1+x^2}\\right|\\le 1$, $\\left|\\frac{1}{1+x^2}\\right|\\le 1$.\nTheo định lý Lagrange, cả 3 hàm đều thỏa điều kiện Lipschitz $|f(x)-f(y)|\\le |x-y|$, do đó liên tục đều trên $[0,+\\infty)$."
  },
  {
    id: 203,
    partId: 4,
    typeId: 15,
    typeName: "Dạng 15: Ứng dụng định lý Lagrange và Cauchy",
    difficulty: "kha",
    question: "Cho $f:[a,b]\\to\\mathbb{R}$ khả vi trên $(a,b)$ với $b-a\\ge 4$. Chứng minh tồn tại $x_0\\in(a,b)$ sao cho $f'(x_0)<1+f^2(x_0)$.",
    solution: "Chọn $a<x_1<x_2<b$ sao cho $x_2-x_1>\\pi$. Áp dụng định lý Lagrange cho $h(x)=\\arctan(f(x))$ trên $[x_1,x_2]$:\n$$\\pi>|\\arctan f(x_2)-\\arctan f(x_1)|=\\frac{|f'(x_0)|}{1+f^2(x_0)}(x_2-x_1) \\Rightarrow \\frac{f'(x_0)}{1+f^2(x_0)}\\le\\frac{\\pi}{x_2-x_1}<1.$$"
  },
  {
    id: 204,
    partId: 4,
    typeId: 15,
    typeName: "Dạng 15: Ứng dụng định lý Lagrange và Cauchy",
    difficulty: "kha",
    question: "Cho $f$ khả vi trên $(a,b)$ thỏa $\\lim_{x\\to a^+}f(x)=+\\infty$, $\\lim_{x\\to b^-}f(x)=-\\infty$ và $f'(x)+f^2(x)+1\\ge 0$ ($\\forall x\\in(a,b)$). Chứng minh $b-a\\ge\\pi$.",
    solution: "Với $a<x_1<x_2<b$, theo Lagrange cho $\\arctan(f(x))$:\n$$\\arctan f(x_2)-\\arctan f(x_1)=\\frac{f'(x_0)}{1+f^2(x_0)}(x_2-x_1)\\ge -(x_2-x_1).$$\nCho $x_1\\to a^+, x_2\\to b^-$ được $-\\frac{\\pi}{2}-\\frac{\\pi}{2}\\ge -(b-a) \\iff b-a\\ge\\pi$."
  },
  {
    id: 205,
    partId: 4,
    typeId: 15,
    typeName: "Dạng 15: Ứng dụng định lý Lagrange và Cauchy",
    difficulty: "kha",
    question: "Cho $f\\in C([a,b])$, khả vi trên $(a,b)$ và $\\lim_{x\\to b^-}f'(x)=A$. Chứng minh $f'_-(b)=A$.",
    solution: "Với $h<0$ đủ nhỏ, theo định lý Lagrange trên $[b+h,b]$ tồn tại $\\theta\\in(0,1)$ sao cho:\n$$f'_-(b)=\\lim_{h\\to 0^-}\\frac{f(b+h)-f(b)}{h}=\\lim_{h\\to 0^-}f'(b+\\theta h)=A.$$"
  },
  {
    id: 206,
    partId: 4,
    typeId: 15,
    typeName: "Dạng 15: Ứng dụng định lý Lagrange và Cauchy",
    difficulty: "kha",
    question: "Cho $f$ khả vi trên $(0,+\\infty)$ và $f'(x)=O(x)$ khi $x\\to+\\infty$. Chứng minh $f(x)=O(x^2)$ khi $x\\to+\\infty$.",
    solution: "Từ giả thiết, tồn tại $M>0, x_0>0$ sao cho $|f'(x)|\\le Mx$ ($\\forall x\\ge x_0$).\nTheo định lý Lagrange trên $[x_0,x]$ (với $\\xi\\in(x_0,x)$): $|f(x)-f(x_0)|=|f'(\\xi)|(x-x_0)\\le Mx(x-x_0)\\le Mx^2$.\nSuy ra $|f(x)|\\le |f(x_0)|+Mx^2$, tức là $f(x)=O(x^2)$ khi $x\\to+\\infty$."
  },
  {
    id: 207,
    partId: 4,
    typeId: 15,
    typeName: "Dạng 15: Ứng dụng định lý Lagrange và Cauchy",
    difficulty: "kha",
    question: "Chứng minh nếu $\\varphi(x)$ khả vi, đơn điệu tăng và $|f'(x)|\\le\\varphi'(x)$ với mọi $x\\ge x_0$ thì $|f(x)-f(x_0)|\\le\\varphi(x)-\\varphi(x_0)$ với mọi $x\\ge x_0$.",
    solution: "Xét hai hàm $g(x)=\\varphi(x)-f(x)$ và $h(x)=\\varphi(x)+f(x)$ trên $[x_0,+\\infty)$, có $g'(x)\\ge 0, h'(x)\\ge 0$ (hoặc dùng định lý Cauchy trên $[x_0,x]$ khi $\\varphi'>0$): suy ra $|f(x)-f(x_0)|\\le\\varphi(x)-\\varphi(x_0)$."
  },
  {
    id: 208,
    partId: 4,
    typeId: 15,
    typeName: "Dạng 15: Ứng dụng định lý Lagrange và Cauchy",
    difficulty: "kha",
    question: "Cho $f,g$ khả vi trên $[0,a]$ thỏa $f(0)=g(0)=0$ và $g(x)>0, g'(x)>0$ trên $(0,a]$. Chứng minh nếu $\\frac{f'}{g'}$ tăng trên $(0,a]$ thì $\\frac{f}{g}$ cũng tăng trên $(0,a]$.",
    solution: "Tính đạo hàm trên $(0,a]$:\n$$\\left(\\frac{f(x)}{g(x)}\\right)'=\\frac{g'(x)}{g(x)}\\left(\\frac{f'(x)}{g'(x)}-\\frac{f(x)-f(0)}{g(x)-g(0)}\\right)=\\frac{g'(x)}{g(x)}\\left(\\frac{f'(x)}{g'(x)}-\\frac{f'(\\theta)}{g'(\\theta)}\\right)\\ge 0$$\n(theo định lý Cauchy với $0<\\theta<x$ và tính tăng của $f'/g'$). Vậy $\\frac{f}{g}$ tăng trên $(0,a]$."
  },

  /* ---------- Dạng 16: Câu 209 – Câu 216 (Khá – Khó) ---------- */
  {
    id: 209,
    partId: 4,
    typeId: 16,
    typeName: "Dạng 16: Số nghiệm của phương trình và đa thức",
    difficulty: "trung-binh",
    question: "Chứng minh rằng các phương trình sau có đúng một nghiệm thực:\na) $x^{13}+7x^3-5=0$;\nb) $3^x+4^x=5^x$.",
    solution: "a) $P'(x)=13x^{12}+21x^2\\ge 0$ (bằng $0$ chỉ tại $x=0$) nên $P$ đồng biến ngặt; lại có $P(0)=-5<0<P(1)=3 \\Rightarrow$ có đúng $1$ nghiệm thực.\nb) Chia hai vế cho $5^x$, hàm $f(x)=(3/5)^x+(4/5)^x-1$ nghịch biến ngặt trên $\\mathbb{R}$ và $f(2)=0 \\Rightarrow$ nghiệm duy nhất $x=2$."
  },
  {
    id: 210,
    partId: 4,
    typeId: 16,
    typeName: "Dạng 16: Số nghiệm của phương trình và đa thức",
    difficulty: "kha",
    question: "Chứng minh phương trình $\\cot x=x$ có đúng $2$ nghiệm trong $(0,2\\pi)$.",
    solution: "Xét $h(x)=\\cot x-x$ trên hai khoảng $(0,\\pi)$ và $(\\pi,2\\pi)$.\nTrên mỗi khoảng, $h'(x)=-\\frac{1}{\\sin^2 x}-1<0$ (nghịch biến ngặt) và giới hạn ở hai đầu mút là $+\\infty$ và $-\\infty$, nên mỗi khoảng có đúng $1$ nghiệm. Tổng cộng có đúng $2$ nghiệm."
  },
  {
    id: 211,
    partId: 4,
    typeId: 16,
    typeName: "Dạng 16: Số nghiệm của phương trình và đa thức",
    difficulty: "kha",
    question: "Chứng minh rằng nếu mọi nghiệm của đa thức $P$ bậc $n\\ge 2$ đều là số thực thì mọi nghiệm của $P'$ cũng đều là số thực.",
    solution: "Giữa hai nghiệm phân biệt liên tiếp của $P$ có ít nhất $1$ nghiệm của $P'$ (theo định lý Rolle).\nNếu $x_0$ là nghiệm bội $k$ của $P$ thì là nghiệm bội $k-1$ của $P'$. Cộng lại $P'$ có đủ $n-1$ nghiệm thực (kể cả bội), bằng đúng bậc của $P'$."
  },
  {
    id: 212,
    partId: 4,
    typeId: 16,
    typeName: "Dạng 16: Số nghiệm của phương trình và đa thức",
    difficulty: "kha",
    question: "Chứng minh với $a_1,\\dots,a_n\\ne 0$ và $\\alpha_1,\\dots,\\alpha_n$ đôi một khác nhau, phương trình $a_1 x^{\\alpha_1}+a_2 x^{\\alpha_2}+\\cdots+a_n x^{\\alpha_n}=0$ có nhiều nhất $n-1$ nghiệm dương.",
    solution: "Chứng minh bằng quy nạp theo $n$. Chia hai vế cho $x^{\\alpha_1}$ rồi đạo hàm: nếu phương trình ban đầu có $\\ge n$ nghiệm dương thì theo định lý Rolle, đạo hàm (gồm $n-1$ số hạng) có $\\ge n-1$ nghiệm dương, mâu thuẫn giả thiết quy nạp."
  },
  {
    id: 213,
    partId: 4,
    typeId: 16,
    typeName: "Dạng 16: Số nghiệm của phương trình và đa thức",
    difficulty: "kho",
    question: "Chứng minh nếu đa thức $P$ bậc $n$ có $n$ nghiệm thực phân biệt lớn hơn $1$ thì đa thức $Q(x)=(x^2+1)P(x)P'(x)+xP^2(x)+x[P'(x)]^2$ (hoặc dạng tích tương đương $F(x)G(x)$) có ít nhất $2n-1$ nghiệm phân biệt.",
    solution: "Phân tích $Q(x)=F(x)G(x)$ với $F(x)=P'(x)+xP(x)=e^{-x^2/2}(e^{x^2/2}P(x))'$ và $G(x)=xP'(x)+P(x)=(xP(x))'$.\nTheo định lý Rolle (với $1<a_1<\\dots<a_n$ là các nghiệm của $P$), $F$ có $n-1$ nghiệm $b_i\\in(a_i,a_{i+1})$ và $G$ có $n$ nghiệm $c_1\\in(0,a_1), c_{i+1}\\in(a_i,a_{i+1})$.\nNếu $b_i=c_{i+1}=r>1$ thì $(r^2-1)P(r)=0 \\Rightarrow P(r)=0$ (vô lý). Vậy $Q$ có ít nhất $2n-1$ nghiệm phân biệt."
  },
  {
    id: 214,
    partId: 4,
    typeId: 16,
    typeName: "Dạng 16: Số nghiệm của phương trình và đa thức",
    difficulty: "kho",
    question: "Giả sử đa thức $P(x)=a_m x^m+\\cdots+a_0$ ($a_m>0$) có $m$ nghiệm thực phân biệt. Chứng minh $Q(x)=P^2(x)-P'(x)$ có đúng $m+1$ nghiệm thực phân biệt nếu $m$ lẻ, và đúng $m$ nghiệm thực phân biệt nếu $m$ chẵn.",
    solution: "Do $P$ có $m$ nghiệm thực phân biệt nên $(P')^2-PP''>0$ ($\\forall x$). Xét dấu $Q(x_k)=-P'(x_k)$ tại các nghiệm $x_1<\\dots<x_m$ của $P$ kết hợp $\\lim_{x\\to\\pm\\infty}Q(x)=+\\infty$, ta suy ra $Q$ có ít nhất $m+1$ nghiệm ($m$ lẻ) hoặc $m$ nghiệm ($m$ chẵn).\nMặt khác tại nghiệm của $Q$, $P(x)Q'(x)=2P'(x)P^2(x)-P(x)P''(x)=2P'(x)Q(x)+(2(P')^2-PP'')>0$ chứng tỏ mọi nghiệm của $Q$ đều đơn và giữa 2 nghiệm liên tiếp của $Q$ có ít nhất 1 nghiệm của $P$, từ đó suy ra số nghiệm chính xác."
  },
  {
    id: 215,
    partId: 4,
    typeId: 16,
    typeName: "Dạng 16: Số nghiệm của phương trình và đa thức",
    difficulty: "kho",
    question: "Giả sử đa thức $P(x)=\\sum_{k=0}^{n}a_k x^k$ có $n$ nghiệm thực phân biệt. Chứng minh nếu tồn tại $p$ ($1\\le p\\le n-1$) sao cho $a_p=0$ và $a_i\\ne 0$ ($\\forall i\\ne p$) thì $a_{p-1}a_{p+1}<0$.",
    solution: "Theo định lý Rolle, $P^{(p-1)}$ có $n-p+1$ nghiệm thực phân biệt và $P^{(p)}$ có $n-p$ nghiệm thực phân biệt xen kẽ nhau.\nTại $x=0$: $P^{(p-1)}(0)=(p-1)!a_{p-1}$, $P^{(p)}(0)=p!a_p=0$, $P^{(p+1)}(0)=(p+1)!a_{p+1}$.\nNếu $a_{p-1}$ và $a_{p+1}$ cùng dấu (giả sử dương) thì $P^{(p-1)}$ đạt cực tiểu dương tại $x=0$, dẫn đến mâu thuẫn với sự xen kẽ nghiệm giữa $P^{(p-1)}$ và $P^{(p)}$."
  },
  {
    id: 216,
    partId: 4,
    typeId: 16,
    typeName: "Dạng 16: Số nghiệm của phương trình và đa thức",
    difficulty: "kho",
    question: "Cho $P$ là đa thức bậc $n$ có $n$ nghiệm thực phân biệt $x_1,\\dots,x_n$ và $Q$ là đa thức bậc $\\le n-1$. Chứng minh:\n$$\\frac{Q(x)}{P(x)}=\\sum_{k=1}^{n}\\frac{Q(x_k)}{P'(x_k)(x-x_k)}$$\nvà suy ra $\\sum_{k=1}^{n}\\frac{1}{P'(x_k)}=0$ ($n\\ge 2$).",
    solution: "Hai vế của $Q(x)=\\sum_{k=1}^{n}Q(x_k)\\frac{P(x)}{P'(x_k)(x-x_k)}$ đều là các đa thức bậc $\\le n-1$ và bằng nhau tại $n$ điểm phân biệt $x_1,\\dots,x_n$ (dùng giới hạn $\\lim_{x\\to x_k}\\frac{P(x)}{x-x_k}=P'(x_k)$) nên đồng nhất bằng nhau.\nCho $Q(x)\\equiv 1$ và đồng nhất hệ số của $x^{n-1}$ (với $n\\ge 2$) ta thu được $\\sum_{k=1}^{n}\\frac{1}{P'(x_k)}=0$."
  },

  /* ---------- Dạng 17: Câu 217 – Câu 235 (Khó) ---------- */
  {
    id: 217,
    partId: 4,
    typeId: 17,
    typeName: "Dạng 17: Định lý Darboux và các bài toán lý thuyết nâng cao về đạo hàm",
    difficulty: "kha",
    question: "Cho $f$ khả vi trên $[0,1]$ thỏa $f'(0)f'(1)<0$. Chứng minh tồn tại $c\\in(0,1)$ sao cho $f'(c)=0$ (không dùng tính liên tục của $f'$).",
    solution: "Không mất tổng quát giả sử $f'(0)<0<f'(1)$. Hàm liên tục $f$ đạt GTNN trên $[0,1]$ tại $c$.\nDo $f'(0)<0$ nên $c\\ne 0$; do $f'(1)>0$ nên $c\\ne 1$. Vậy $c\\in(0,1)$, theo định lý Fermat suy ra $f'(c)=0$."
  },
  {
    id: 218,
    partId: 4,
    typeId: 17,
    typeName: "Dạng 17: Định lý Darboux và các bài toán lý thuyết nâng cao về đạo hàm",
    difficulty: "kha",
    question: "Chứng minh định lý Darboux: nếu $f$ khả vi trên khoảng mở $I$ thì $f'$ nhận mọi giá trị trung gian trong $I$.",
    solution: "Với $a,b\\in I$ ($a<b$) và $f'(a)<\\lambda<f'(b)$, xét hàm $g(x)=f(x)-\\lambda x$ trên $[a,b]$ có $g'(a)<0<g'(b)$.\nTương tự Câu 217, $\\exists c\\in(a,b)$ sao cho $g'(c)=0 \\iff f'(c)=\\lambda$."
  },
  {
    id: 219,
    partId: 4,
    typeId: 17,
    typeName: "Dạng 17: Định lý Darboux và các bài toán lý thuyết nâng cao về đạo hàm",
    difficulty: "trung-binh",
    question: "Chứng minh rằng nếu tồn tại các đạo hàm một phía $f'_-(x_0)$ và $f'_+(x_0)$ hữu hạn thì $f$ liên tục tại $x_0$.",
    solution: "Từ định nghĩa đạo hàm phải và đạo hàm trái, khi $x\\to x_0^\\pm$ ta có:\n$$f(x)-f(x_0)=\\big(f'_\\pm(x_0)+o(1)\\big)(x-x_0)\\to 0.$$\nVậy $\\lim_{x\\to x_0}f(x)=f(x_0)$, tức $f$ liên tục tại $x_0$."
  },
  {
    id: 220,
    partId: 4,
    typeId: 17,
    typeName: "Dạng 17: Định lý Darboux và các bài toán lý thuyết nâng cao về đạo hàm",
    difficulty: "trung-binh",
    question: "Cho $f$ khả vi trên $\\mathbb{R}$. Khảo sát tính khả vi của hàm số $|f(x)|$.",
    solution: "$|f|$ khả vi tại mọi $x$ mà $f(x)\\ne 0$.\nTại điểm $x_0$ có $f(x_0)=0$: $|f|$ khả vi tại $x_0 \\iff f'(x_0)=0$ (khi đó $|f|'(x_0)=0$)."
  },
  {
    id: 221,
    partId: 4,
    typeId: 17,
    typeName: "Dạng 17: Định lý Darboux và các bài toán lý thuyết nâng cao về đạo hàm",
    difficulty: "kho",
    question: "Cho $f$ khả vi trên $[0,1]$, $f(0)=0$ và tồn tại $K>0$ sao cho $|f'(x)|\\le K|f(x)|$ ($\\forall x\\in[0,1]$). Chứng minh $f(x)\\equiv 0$ trên $[0,1]$.",
    solution: "Trên $[0, \\frac{1}{2K}]\\cap[0,1]$, áp dụng định lý Lagrange liên tiếp cho thấy với mọi $x$ thuộc đoạn đó:\n$$|f(x)|\\le (Kx)^n |f(x_n)|\\le \\frac{1}{2^n}\\max|f|\\to 0 \\Rightarrow f\\equiv 0.$$\nLặp lại lập luận trên các đoạn tiếp theo $[\\frac{1}{2K},\\frac{2}{2K}],\\dots$ suy ra $f(x)\\equiv 0$ trên toàn bộ $[0,1]$."
  },
  {
    id: 222,
    partId: 4,
    typeId: 17,
    typeName: "Dạng 17: Định lý Darboux và các bài toán lý thuyết nâng cao về đạo hàm",
    difficulty: "kho",
    question: "Cho $f$ liên tục trên $[a,b]$, $g$ khả vi trên $[a,b]$ với $g(a)=0$. Chứng minh nếu tồn tại $\\lambda\\ne 0$ sao cho $|g(x)f(x)+\\lambda g'(x)|\\le |g(x)|$ ($\\forall x\\in[a,b]$) thì $g(x)\\equiv 0$ trên $[a,b]$.",
    solution: "Do $f$ liên tục trên $[a,b]$ nên bị chặn: $|f(x)|\\le A$. Từ bất đẳng thức tam giác suy ra $|g'(x)|\\le \\frac{1+A}{|\\lambda|}|g(x)|$.\nĐưa về Câu 221 trên từng đoạn con độ dài $\\le \\frac{|\\lambda|}{2(1+A)}$, suy ra $g(x)\\equiv 0$ trên $[a,b]$."
  },
  {
    id: 223,
    partId: 4,
    typeId: 17,
    typeName: "Dạng 17: Định lý Darboux và các bài toán lý thuyết nâng cao về đạo hàm",
    difficulty: "kha",
    question: "Cho $f$ khả vi cấp hai trên $(a,b)$ thỏa $\\alpha f''(x)+\\beta f'(x)+\\gamma f(x)=0$ ($\\alpha^2+\\beta^2>0$). Chứng minh $f\\in C^\\infty(a,b)$.",
    solution: "• Nếu $\\alpha\\ne 0$: rút $f''=-\\frac{\\beta}{\\alpha}f'-\\frac{\\gamma}{\\alpha}f$; quy nạp suy ra $f^{(n)}$ là tổ hợp tuyến tính của $f, f'$ nên tồn tại và liên tục với mọi $n$.\n• Nếu $\\alpha=0$ thì $\\beta\\ne 0$: $f'=-\\frac{\\gamma}{\\beta}f \\Rightarrow f^{(n)}=(-\\gamma/\\beta)^n f$, liên tục với mọi $n$."
  },
  {
    id: 224,
    partId: 4,
    typeId: 17,
    typeName: "Dạng 17: Định lý Darboux và các bài toán lý thuyết nâng cao về đạo hàm",
    difficulty: "kha",
    question: "Cho $f$ khả vi trên $(a,b)$ sao cho $f'(x)=g(f(x))$ với $g\\in C^\\infty(\\mathbb{R})$. Chứng minh $f\\in C^\\infty(a,b)$.",
    solution: "Lấy đạo hàm hai vế được $f''=g'(f)f'=g'(f)g(f)$. Quy nạp suy ra $f^{(n)}$ là một đa thức của $g(f),g'(f),\\dots,g^{(n-1)}(f)$ nên tồn tại và liên tục với mọi $n$."
  },
  {
    id: 225,
    partId: 4,
    typeId: 17,
    typeName: "Dạng 17: Định lý Darboux và các bài toán lý thuyết nâng cao về đạo hàm",
    difficulty: "kho",
    question: "Cho $f$ khả vi trên khoảng mở $I$ và $[a,b]\\subset I$. Chứng minh $f$ khả vi đều trên $[a,b]$ khi và chỉ khi $f'$ liên tục trên $[a,b]$.",
    solution: "• Chiều thuận: dãy hàm liên tục $g_n(x)=\\frac{f(x+h_n)-f(x)}{h_n}$ (với $h_n\\to 0$) hội tụ đều về $f'(x)$ trên $[a,b]$ nên $f'$ liên tục trên $[a,b]$.\n• Chiều đảo: theo định lý Lagrange, $\\frac{f(x+h)-f(x)}{h}-f'(x)=f'(x+\\theta h)-f'(x)$; vì $f'$ liên tục trên đoạn đóng $[a,b]$ nên liên tục đều, suy ra $f$ khả vi đều."
  },
  {
    id: 226,
    partId: 4,
    typeId: 17,
    typeName: "Dạng 17: Định lý Darboux và các bài toán lý thuyết nâng cao về đạo hàm",
    difficulty: "kho",
    question: "Cho $f\\in C^2(\\mathbb{R})$ nhận giá trị trong $[-1,1]$ và $[f(0)]^2+[f'(0)]^2=4$. Chứng minh tồn tại $x_0\\in\\mathbb{R}$ sao cho $f(x_0)+f''(x_0)=0$.",
    solution: "Theo định lý Lagrange trên $[-2,0]$ và $[0,2]$, tồn tại $a\\in(-2,0), b\\in(0,2)$ sao cho $|f'(a)|\\le 1, |f'(b)|\\le 1$.\nXét $F(x)=f^2(x)+[f'(x)]^2$ có $F(0)=4$ và $F(a)\\le 2, F(b)\\le 2$. Do đó $F$ đạt cực đại trên $[a,b]$ tại điểm trong $x_0\\in(a,b) \\Rightarrow F'(x_0)=2f'(x_0)(f(x_0)+f''(x_0))=0$.\nVì $F(x_0)\\ge 4$ và $f^2(x_0)\\le 1$ nên $f'(x_0)\\ne 0 \\Rightarrow f(x_0)+f''(x_0)=0$."
  },
  {
    id: 227,
    partId: 4,
    typeId: 17,
    typeName: "Dạng 17: Định lý Darboux và các bài toán lý thuyết nâng cao về đạo hàm",
    difficulty: "kho",
    question: "Cho $f$ khả vi liên tục trên $[0,+\\infty)$, $f(0)=1$ và $|f(x)|\\le e^{-x}$ ($\\forall x\\ge 0$). Chứng minh tồn tại $x_0>0$ sao cho $f'(x_0)=-e^{-x_0}$.",
    solution: "Xét $g(x)=f(x)-e^{-x}$ có $g(0)=0$, $g(x)\\le 0$ ($\\forall x\\ge 0$) và $\\lim_{x\\to+\\infty}g(x)=0$.\nNếu $g\\equiv 0$ thì hiển nhiên đúng với mọi $x_0>0$; nếu $\\exists a>0: g(a)<0$ thì $g$ đạt GTNN tại điểm trong $x_0>0 \\Rightarrow g'(x_0)=0 \\iff f'(x_0)=-e^{-x_0}$."
  },
  {
    id: 228,
    partId: 4,
    typeId: 17,
    typeName: "Dạng 17: Định lý Darboux và các bài toán lý thuyết nâng cao về đạo hàm",
    difficulty: "kho",
    question: "Cho $f$ khả vi liên tục trên $[1,+\\infty)$, $f(1)=1$ và $|f(x)|\\le\\frac{1}{x}$ ($\\forall x\\ge 1$). Chứng minh tồn tại $x_0>1$ sao cho $f'(x_0)=-\\frac{1}{x_0^2}$.",
    solution: "Hoàn toàn tương tự Câu 227 với hàm phụ $g(x)=f(x)-\\frac{1}{x}$ trên $[1,+\\infty)$."
  },
  {
    id: 229,
    partId: 4,
    typeId: 17,
    typeName: "Dạng 17: Định lý Darboux và các bài toán lý thuyết nâng cao về đạo hàm",
    difficulty: "kho",
    question: "Chứng minh hàm số $f(x)=\\begin{cases} x^2\\left|\\cos\\dfrac{\\pi}{x}\\right| & (x\\ne 0), \\\\ 0 & (x=0) \\end{cases}$ không khả vi tại mọi $x_n=\\frac{2}{2n+1}$ ($n\\in\\mathbb{Z}$) nhưng lại khả vi tại $0$.",
    solution: "• Tại $x=0$: $f'(0)=\\lim_{x\\to 0}x\\left|\\cos\\frac{\\pi}{x}\\right|=0$ (khả vi tại $0$).\n• Tại $x_n=\\frac{2}{2n+1}$: $\\cos\\frac{\\pi}{x_n}=0$ và đổi dấu qua $x_n$, tính trực tiếp đạo hàm một phía được $f'_+(x_n)=\\pi\\ne -\\pi=f'_-(x_n)$ nên không khả vi tại $x_n$."
  },
  {
    id: 230,
    partId: 4,
    typeId: 17,
    typeName: "Dạng 17: Định lý Darboux và các bài toán lý thuyết nâng cao về đạo hàm",
    difficulty: "kho",
    question: "Chứng minh nếu $|a_1\\sin x+a_2\\sin 2x+\\cdots+a_n\\sin nx|\\le |\\sin x|$ ($\\forall x\\in\\mathbb{R}$) thì $|a_1+2a_2+\\cdots+na_n|\\le 1$.",
    solution: "Đặt $f(x)=\\sum_{k=1}^{n}a_k\\sin(kx)$ (có $f(0)=0$). Ta có:\n$$\\left|\\sum_{k=1}^{n}ka_k\\right|=|f'(0)|=\\lim_{x\\to 0}\\left|\\frac{f(x)}{x}\\right|=\\lim_{x\\to 0}\\left|\\frac{f(x)}{\\sin x}\\right|\\left|\\frac{\\sin x}{x}\\right|\\le 1\\cdot 1=1.$$"
  },
  {
    id: 231,
    partId: 4,
    typeId: 17,
    typeName: "Dạng 17: Định lý Darboux và các bài toán lý thuyết nâng cao về đạo hàm",
    difficulty: "trung-binh",
    question: "Cho $f_1,\\dots,f_n$ khác $0$ và khả vi tại $x$. Chứng minh:\n$$\\frac{\\left(\\prod_{k=1}^{n}f_k\\right)'(x)}{\\prod_{k=1}^{n}f_k(x)}=\\sum_{k=1}^{n}\\frac{f'_k(x)}{f_k(x)}.$$",
    solution: "Lấy đạo hàm hai vế của $\\ln\\left|\\prod_{k=1}^{n}f_k(x)\\right|=\\sum_{k=1}^{n}\\ln|f_k(x)|$ trong lân cận điểm $x$ (nơi các $f_k$ không đổi dấu) hoặc quy nạp theo $n$ bằng quy tắc đạo hàm tích."
  },
  {
    id: 232,
    partId: 4,
    typeId: 17,
    typeName: "Dạng 17: Định lý Darboux và các bài toán lý thuyết nâng cao về đạo hàm",
    difficulty: "kho",
    question: "Tính các tổng sau bằng phương pháp đạo hàm:\na) $\\sum_{k=0}^{n}ke^{kx}$;\nb) $\\sum_{k=0}^{2n}(-1)^k\\binom{2n}{k}k^n$ ($n\\ge 1$).",
    solution: "a) Đạo hàm hai vế $\\sum_{k=0}^{n}e^{kx}=\\frac{1-e^{(n+1)x}}{1-e^x}$ ($x\\ne 0$) được $\\frac{ne^{(n+2)x}-(n+1)e^{(n+1)x}+e^x}{(1-e^x)^2}$ (với $x=0$ tổng bằng $\\frac{n(n+1)}{2}$).\nb) Đạo hàm $n$ lần đẳng thức $\\sum_{k=0}^{2n}(-1)^k\\binom{2n}{k}e^{kx}=(1-e^x)^{2n}$ rồi thay $x=0$; vì $n<2n$ nên vế phải bằng $0$."
  },
  {
    id: 233,
    partId: 4,
    typeId: 17,
    typeName: "Dạng 17: Định lý Darboux và các bài toán lý thuyết nâng cao về đạo hàm",
    difficulty: "kho",
    question: "Chứng minh công thức Taylor với phần dư dạng Schlömilch-Roche: với mọi $p>0$, tồn tại $\\theta\\in(0,1)$ sao cho:\n$$R_n(x)=\\frac{f^{(n+1)}(x_0+\\theta(x-x_0))}{n!\\,p}(1-\\theta)^{n+1-p}(x-x_0)^{n+1}.$$",
    solution: "Áp dụng định lý Cauchy trên $[x_0,x]$ cho $\\varphi(z)=f(x)-\\sum_{k=0}^{n}\\frac{f^{(k)}(z)}{k!}(x-z)^k$ và $\\psi(z)=(x-z)^p$ (có $\\varphi(x)=\\psi(x)=0$) với điểm trung gian $c=x_0+\\theta(x-x_0)$ ta rút ra ngay công thức trên."
  },
  {
    id: 234,
    partId: 4,
    typeId: 17,
    typeName: "Dạng 17: Định lý Darboux và các bài toán lý thuyết nâng cao về đạo hàm",
    difficulty: "kho",
    question: "Cho $f\\in C^{n+1}[a,b]$ và $Q(t)=\\frac{f(x)-f(t)}{x-t}$ ($t\\ne x$). Chứng minh công thức Taylor với phần dư $r_n(x)=\\frac{Q^{(n)}(x_0)}{n!}(x-x_0)^{n+1}$.",
    solution: "Từ đẳng thức $f(t)=f(x)+(t-x)Q(t)$, đạo hàm theo $t$ liên tiếp $k$ lần bằng công thức Leibniz ($k=1,\\dots,n$) rồi thay $t=x_0$ và khử dần các đạo hàm $Q^{(j)}(x_0)$ ta rút ra ngay $f(x)-\\sum_{k=0}^{n}\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k=\\frac{Q^{(n)}(x_0)}{n!}(x-x_0)^{n+1}$."
  },
  {
    id: 235,
    partId: 4,
    typeId: 17,
    typeName: "Dạng 17: Định lý Darboux và các bài toán lý thuyết nâng cao về đạo hàm",
    difficulty: "kho",
    question: "Cho $f$ khả vi trên $(0,+\\infty)$. Chứng minh nếu $\\lim_{x\\to+\\infty}(f(x)-2\\sqrt{x}f'(x))=0$ (với điều kiện $f(x)e^{-\\sqrt{x}}\\to 0$, hoặc đề dấu cộng $\\lim_{x\\to+\\infty}(f(x)+2\\sqrt{x}f'(x))=0$) thì $\\lim_{x\\to+\\infty}f(x)=0$.",
    solution: "• Với dấu cộng $\\lim_{x\\to+\\infty}(f(x)+2\\sqrt{x}f'(x))=0$: áp dụng định lý Cauchy (hoặc L'Hôpital dạng $\\frac{*}{\\infty}$) cho $e^{\\sqrt{x}}f(x)$ và $e^{\\sqrt{x}}$ trên $[a,x]$ tương tự Câu 119:\n$$\\lim_{x\\to+\\infty}f(x)=\\lim_{x\\to+\\infty}\\frac{e^{\\sqrt{x}}f(x)}{e^{\\sqrt{x}}}=\\lim_{x\\to+\\infty}(f(x)+2\\sqrt{x}f'(x))=0.$$\n• Lưu ý với dấu trừ $f(x)-2\\sqrt{x}f'(x)\\to 0$: cần thêm giả thiết $f(x)e^{-\\sqrt{x}}\\to 0$ (chẳng hạn $f$ bị chặn) mới suy ra $f(x)\\to 0$, vì hàm $f(x)=e^{\\sqrt{x}}$ thỏa $f-2\\sqrt{x}f'\\equiv 0$ nhưng tiến ra $+\\infty$."
  }
);
