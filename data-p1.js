/* DỮ LIỆU MẪU để chạy thử (Claude tự soạn), sẽ được thay bằng dữ liệu thật của Tập 1 */
window.GT1_DATA = window.GT1_DATA || { parts: [], questions: [] };

window.GT1_DATA.parts.push({
  partId: 1,
  title: "Tập 1/5: Đạo hàm cơ bản, Tính khả vi, Vi phân & Đạo hàm cấp cao",
  theoryHtml:
    "<h3>1.1 Định nghĩa đạo hàm</h3>" +
    "<p>$$f'(x_0)=\\lim_{x\\to x_0}\\frac{f(x)-f(x_0)}{x-x_0}$$</p>" +
    "<h3>1.2 Tính khả vi</h3>" +
    "<p>Hàm số khả vi tại $x_0$ khi đạo hàm trái và đạo hàm phải tại đó tồn tại hữu hạn và bằng nhau. Khả vi tại $x_0$ thì liên tục tại $x_0$, điều ngược lại không đúng.</p>" +
    "<h3>1.3 Vi phân và tính gần đúng</h3>" +
    "<p>$$f(x_0+\\Delta x)\\approx f(x_0)+f'(x_0)\\,\\Delta x$$</p>" +
    "<h3>1.4 Công thức Leibniz</h3>" +
    "<p>$$(uv)^{(n)}=\\sum_{k=0}^{n}C_n^k\\,u^{(k)}v^{(n-k)}$$</p>"
});

window.GT1_DATA.questions.push(
  {
    id: 1,
    partId: 1,
    typeId: 1,
    typeName: "Dạng 1: Đạo hàm cơ bản và đạo hàm hàm hợp",
    difficulty: "de",
    question: "Tính đạo hàm của hàm số $f(x)=\\sqrt[3]{x^2+1}$.",
    solution: "Đặt $u=x^2+1>0$ thì $f=u^{1/3}$.\nTheo quy tắc đạo hàm hàm hợp:\n$$f'(x)=\\frac{1}{3}u^{-2/3}\\cdot u'=\\frac{2x}{3\\sqrt[3]{(x^2+1)^2}}.$$"
  },
  {
    id: 2,
    partId: 1,
    typeId: 2,
    typeName: "Dạng 2: Tính khả vi của hàm số",
    difficulty: "trung-binh",
    question: "Tìm $a, b$ để hàm số sau khả vi tại $x=1$:\n$$f(x)=\\begin{cases}x^2 & \\text{khi } x\\le 1\\\\ ax+b & \\text{khi } x>1\\end{cases}$$",
    solution: "Muốn khả vi tại $1$ thì trước hết $f$ phải liên tục tại $1$: $a+b=1$.\nĐạo hàm trái: $f'_-(1)=2$. Đạo hàm phải: $f'_+(1)=a$.\nSuy ra $a=2$ và $b=-1$."
  },
  {
    id: 3,
    partId: 1,
    typeId: 3,
    typeName: "Dạng 3: Vi phân và tính gần đúng",
    difficulty: "kha",
    question: "Dùng vi phân, tính gần đúng $\\sqrt[4]{16{,}32}$.",
    solution: "Xét $f(x)=\\sqrt[4]{x}$ với $x_0=16$, $\\Delta x=0{,}32$.\nTa có $f(16)=2$ và $f'(x)=\\frac{1}{4}x^{-3/4}$ nên $f'(16)=\\frac{1}{32}$.\nVậy $\\sqrt[4]{16{,}32}\\approx 2+\\frac{0{,}32}{32}=2{,}01$."
  },
  {
    id: 4,
    partId: 1,
    typeId: 4,
    typeName: "Dạng 4: Đạo hàm cấp cao",
    difficulty: "kho",
    question: "Cho $f(x)=x^2e^{2x}$. Tính $f^{(10)}(0)$.",
    solution: "Áp dụng công thức Leibniz với $u=x^2$, $v=e^{2x}$.\nTại $x=0$, trong các đạo hàm của $u$ chỉ có $u''(0)=2$ khác $0$, nên chỉ còn số hạng $k=2$:\n$$f^{(10)}(0)=C_{10}^2\\cdot 2\\cdot 2^8=45\\cdot 2\\cdot 256=23040.$$"
  },
  {
    id: 5,
    partId: 1,
    typeId: 4,
    typeName: "Dạng 4: Đạo hàm cấp cao",
    difficulty: "rat-kho",
    question: "Cho $f(x)=\\arctan x$. Tính $f^{(2025)}(0)$.",
    solution: "Với $|x|<1$:\n$$f'(x)=\\frac{1}{1+x^2}=\\sum_{k=0}^{\\infty}(-1)^kx^{2k}.$$\nTích phân từng số hạng, do $f(0)=0$:\n$$f(x)=\\sum_{k=0}^{\\infty}\\frac{(-1)^k x^{2k+1}}{2k+1}.$$\nSo với khai triển Maclaurin: $f^{(2k+1)}(0)=(-1)^k(2k)!$.\nVới $2k+1=2025$ thì $k=1012$, nên $f^{(2025)}(0)=2024!$."
  }
);
