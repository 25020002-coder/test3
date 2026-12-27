/* Tập 1/5: Đạo hàm cơ bản, Tính khả vi, Vi phân & Đạo hàm cấp cao (Câu 1 – Câu 60) */
window.GT1_DATA = window.GT1_DATA || { parts: [], questions: [] };

window.GT1_DATA.parts.push({
  partId: 1,
  title: "Tập 1/5: Đạo hàm cơ bản, Tính khả vi, Vi phân & Đạo hàm cấp cao",
  theoryHtml:
    "<h3>1.1 Định nghĩa đạo hàm và tính khả vi</h3>" +
    "<ul>" +
    "<li><strong>Đạo hàm tại một điểm:</strong> Hàm số $f(x)$ khả vi tại $x_0$ khi và chỉ khi tồn tại giới hạn hữu hạn: $$f'(x_0)=\\lim_{x\\to x_0}\\frac{f(x)-f(x_0)}{x-x_0} \\iff f'_+(x_0)=f'_-(x_0)\\in\\mathbb{R}.$$</li>" +
    "<li><strong>Liên hệ với tính liên tục:</strong> Khả vi tại $x_0 \\Rightarrow$ liên tục tại $x_0$ (chiều ngược lại không đúng).</li>" +
    "<li><strong>Vi phân cấp 1:</strong> $dy=f'(x)\\,dx$. Công thức tính gần đúng: $f(x_0+\\Delta x)\\approx f(x_0)+f'(x_0)\\Delta x$.</li>" +
    "<li><strong>Vi phân cấp cao:</strong> Với biến độc lập $x$, $d^n y=f^{(n)}(x)\\,dx^n$. Với hàm hợp $y=f(u(x))$, $d^2 y=f''(u)\\,du^2+f'(u)\\,d^2 u$.</li>" +
    "</ul>" +
    "<h3>1.2 Các quy tắc tính đạo hàm</h3>" +
    "<ul>" +
    "<li><strong>Hàm hợp:</strong> $(f(u(x)))'=f'(u)\\cdot u'(x)$.</li>" +
    "<li><strong>Hàm ngược:</strong> Nếu $y=f(x)$ đơn điệu và $f'(x)\\ne 0$ thì $x'(y)=\\dfrac{1}{y'(x)}$ và $x''(y)=-\\dfrac{y''(x)}{[y'(x)]^3}$.</li>" +
    "<li><strong>Hàm tham số:</strong> Với $\\begin{cases}x=x(t)\\\\ y=y(t)\\end{cases}$ ($x'(t)\\ne 0$): $y'_x=\\dfrac{y'_t}{x'_t}$ và $y''_{xx}=\\dfrac{(y'_x)'_t}{x'_t}=\\dfrac{y''_t x'_t-x''_t y'_t}{(x'_t)^3}$.</li>" +
    "<li><strong>Hàm ẩn:</strong> Đạo hàm hai vế phương trình $F(x,y)=0$ theo $x$ (coi $y=y(x)$) rồi rút $y'$.</li>" +
    "<li><strong>Đạo hàm logarit:</strong> Với $y=[u(x)]^{v(x)}$ ($u>0$), lấy $\\ln y=v(x)\\ln u(x)$ rồi đạo hàm: $y'=y\\left(v'\\ln u+v\\dfrac{u'}{u}\\right)$.</li>" +
    "</ul>" +
    "<h3>1.3 Đạo hàm cấp cao và công thức Leibniz</h3>" +
    "<p><strong>Công thức Leibniz:</strong> $$(u\\cdot v)^{(n)}=\\sum_{k=0}^{n}\\binom{n}{k}u^{(k)}v^{(n-k)}$$</p>" +
    "<p><strong>Bảng đạo hàm cấp $n$ cơ bản:</strong></p>" +
    "<ul class=\"formulas\">" +
    "<li>$(x^\\alpha)^{(n)} = \\alpha(\\alpha-1)\\cdots(\\alpha-n+1)x^{\\alpha-n}$</li>" +
    "<li>$\\big((x+a)^{-1}\\big)^{(n)} = (-1)^n n!(x+a)^{-n-1}$</li>" +
    "<li>$\\big(\\ln(x+a)\\big)^{(n)} = (-1)^{n-1}(n-1)!(x+a)^{-n}$</li>" +
    "<li>$(e^{ax})^{(n)} = a^n e^{ax}$</li>" +
    "<li>$\\big(\\sin(ax+b)\\big)^{(n)} = a^n\\sin\\!\\left(ax+b+n\\dfrac{\\pi}{2}\\right)$</li>" +
    "<li>$\\big(\\cos(ax+b)\\big)^{(n)} = a^n\\cos\\!\\left(ax+b+n\\dfrac{\\pi}{2}\\right)$</li>" +
    "</ul>"
});

window.GT1_DATA.questions.push(
  /* ---------- Dạng 1: Câu 1 – Câu 15 (Dễ) ---------- */
  {
    id: 1,
    partId: 1,
    typeId: 1,
    typeName: "Dạng 1: Đạo hàm cơ bản và đạo hàm hàm hợp",
    difficulty: "de",
    question: "Tính đạo hàm của hàm số $f(x)=\\sqrt[3]{x-1}$ trên $\\mathbb{R}$.",
    solution: "Với $x\\ne 1$: $f'(x)=\\frac{1}{3\\sqrt[3]{(x-1)^2}}$.\nTại $x=1$: $f'(1)=\\lim_{\\Delta x\\to 0}\\frac{\\sqrt[3]{\\Delta x}}{\\Delta x}=\\lim_{\\Delta x\\to 0}\\frac{1}{\\sqrt[3]{(\\Delta x)^2}}=+\\infty$. Vậy $f$ không có đạo hàm hữu hạn tại $x=1$."
  },
  {
    id: 2,
    partId: 1,
    typeId: 1,
    typeName: "Dạng 1: Đạo hàm cơ bản và đạo hàm hàm hợp",
    difficulty: "de",
    question: "Tính đạo hàm của các hàm số:\na) $f(x)=\\tan(x^3+x)$;\nb) $g(x)=e^{\\sin x}$.",
    solution: "a) $f'(x)=\\frac{3x^2+1}{\\cos^2(x^3+x)}$.\nb) $g'(x)=\\cos x\\cdot e^{\\sin x}$."
  },
  {
    id: 3,
    partId: 1,
    typeId: 1,
    typeName: "Dạng 1: Đạo hàm cơ bản và đạo hàm hàm hợp",
    difficulty: "de",
    question: "Tính đạo hàm của hàm số $y=\\cos^2\\!\\left(\\sin\\frac{x}{3}\\right)$.",
    solution: "$y'=2\\cos\\!\\left(\\sin\\frac{x}{3}\\right)\\left[-\\sin\\!\\left(\\sin\\frac{x}{3}\\right)\\right]\\cdot\\frac{1}{3}\\cos\\frac{x}{3}=-\\frac{1}{3}\\cos\\frac{x}{3}\\sin\\!\\left(2\\sin\\frac{x}{3}\\right)$."
  },
  {
    id: 4,
    partId: 1,
    typeId: 1,
    typeName: "Dạng 1: Đạo hàm cơ bản và đạo hàm hàm hợp",
    difficulty: "de",
    question: "Tính đạo hàm của hàm số $y=\\sqrt[3]{\\sqrt{\\sinh x}+1}$ ($x>0$).",
    solution: "Đặt $u=\\sqrt{\\sinh x}+1$, ta có:\n$$y'=\\frac{1}{3u^{2/3}}\\cdot\\frac{\\cosh x}{2\\sqrt{\\sinh x}}=\\frac{\\cosh x}{6\\sqrt{\\sinh x}\\sqrt[3]{(\\sqrt{\\sinh x}+1)^2}}.$$"
  },
  {
    id: 5,
    partId: 1,
    typeId: 1,
    typeName: "Dạng 1: Đạo hàm cơ bản và đạo hàm hàm hợp",
    difficulty: "de",
    question: "Tính đạo hàm của các hàm số:\na) $g(x)=3\\sec x-10\\cos x$;\nb) $h(w)=3w^{-4}-w^2\\tan w$;\nc) $y=5\\sin x\\cot x+4\\csc x$;\nd) $P(t)=\\frac{\\sin t}{3-2\\cos t}$.",
    solution: "a) $g'(x)=3\\sec x\\tan x+10\\sin x$.\nb) $h'(w)=-12w^{-5}-2w\\tan w-w^2\\sec^2 w$.\nc) Rút gọn $y=5\\cos x+4\\csc x \\Rightarrow y'=-5\\sin x-4\\csc x\\cot x$.\nd) $P'(t)=\\frac{\\cos t(3-2\\cos t)-2\\sin^2 t}{(3-2\\cos t)^2}=\\frac{3\\cos t-2}{(3-2\\cos t)^2}$."
  },
  {
    id: 6,
    partId: 1,
    typeId: 1,
    typeName: "Dạng 1: Đạo hàm cơ bản và đạo hàm hàm hợp",
    difficulty: "de",
    question: "Tính đạo hàm của các hàm số:\na) $f(x)=\\sin(3x^2+x)$;\nb) $f(t)=(2t^3+\\cos t)^{50}$;\nc) $h(w)=e^{w^4-3w^2+9}$;\nd) $g(x)=\\ln(x^{-4}+x^4)$;\ne) $y=\\sec(1-5x)$;\nf) $P(t)=\\cos^4 t+\\cos(t^4)$.",
    solution: "a) $f'(x)=(6x+1)\\cos(3x^2+x)$.\nb) $f'(t)=50(6t^2-\\sin t)(2t^3+\\cos t)^{49}$.\nc) $h'(w)=(4w^3-6w)e^{w^4-3w^2+9}$.\nd) $g'(x)=\\frac{-4x^{-5}+4x^3}{x^{-4}+x^4}$.\ne) $y'=-5\\sec(1-5x)\\tan(1-5x)$.\nf) $P'(t)=-4\\cos^3 t\\sin t-4t^3\\sin(t^4)$."
  },
  {
    id: 7,
    partId: 1,
    typeId: 1,
    typeName: "Dạng 1: Đạo hàm cơ bản và đạo hàm hàm hợp",
    difficulty: "de",
    question: "Tính đạo hàm của các hàm số:\na) $T(x)=\\arctan(2x)\\sqrt[3]{1-3x^2}$;\nb) $y=\\frac{(x^3+4)^5}{(1-2x^2)^3}$.",
    solution: "a) $T'(x)=\\frac{2\\sqrt[3]{1-3x^2}}{1+4x^2}-\\frac{2x\\arctan(2x)}{(1-3x^2)^{2/3}}$.\nb) $y'=\\frac{5(x^3+4)^4(3x^2)(1-2x^2)^3-(x^3+4)^5\\cdot 3(1-2x^2)^2(-4x)}{(1-2x^2)^6}=\\frac{3x(x^3+4)^4(5x-6x^3+16)}{(1-2x^2)^4}$."
  },
  {
    id: 8,
    partId: 1,
    typeId: 1,
    typeName: "Dạng 1: Đạo hàm cơ bản và đạo hàm hàm hợp",
    difficulty: "de",
    question: "Tính đạo hàm $I=\\frac{d}{dx}\\left(e^{\\cos\\frac{x-1}{x+1}}\\right)$ với $x\\ne -1$.",
    solution: "$I=e^{\\cos\\frac{x-1}{x+1}}\\left(-\\sin\\frac{x-1}{x+1}\\right)\\cdot\\frac{2}{(x+1)^2}=-\\frac{2}{(x+1)^2}e^{\\cos\\frac{x-1}{x+1}}\\sin\\frac{x-1}{x+1}$."
  },
  {
    id: 9,
    partId: 1,
    typeId: 1,
    typeName: "Dạng 1: Đạo hàm cơ bản và đạo hàm hàm hợp",
    difficulty: "de",
    question: "Tính đạo hàm của hàm số $y=\\ln\\sqrt[3]{\\frac{e^x}{1+\\cos x}}$ ($x\\ne (2n+1)\\pi$).",
    solution: "$y=\\frac{x}{3}-\\frac{1}{3}\\ln(1+\\cos x) \\Rightarrow y'=\\frac{1}{3}+\\frac{\\sin x}{3(1+\\cos x)}=\\frac{1+\\tan(x/2)}{3}$."
  },
  {
    id: 10,
    partId: 1,
    typeId: 1,
    typeName: "Dạng 1: Đạo hàm cơ bản và đạo hàm hàm hợp",
    difficulty: "de",
    question: "Tính đạo hàm của hàm số $y=\\frac{1+x^2}{\\sqrt[3]{x^4}\\sin^7 x}$ ($x\\ne n\\pi$) bằng phương pháp logarit hóa.",
    solution: "$\\ln|y|=\\ln(1+x^2)-\\frac{4}{3}\\ln|x|-7\\ln|\\sin x| \\Rightarrow y'=\\frac{1+x^2}{\\sqrt[3]{x^4}\\sin^7 x}\\left(\\frac{2x}{1+x^2}-\\frac{4}{3x}-7\\cot x\\right)$."
  },
  {
    id: 11,
    partId: 1,
    typeId: 1,
    typeName: "Dạng 1: Đạo hàm cơ bản và đạo hàm hàm hợp",
    difficulty: "de",
    question: "Tính đạo hàm của hàm số $y=2^{\\frac{x}{\\ln x}}$ ($x>0, x\\ne 1$).",
    solution: "Lấy logarit hai vế: $\\ln y=\\frac{x\\ln 2}{\\ln x} \\Rightarrow \\frac{y'}{y}=\\ln 2\\cdot\\frac{\\ln x-1}{\\ln^2 x}$.\nSuy ra $y'=2^{\\frac{x}{\\ln x}}\\ln 2\\cdot\\frac{\\ln x-1}{\\ln^2 x}$."
  },
  {
    id: 12,
    partId: 1,
    typeId: 1,
    typeName: "Dạng 1: Đạo hàm cơ bản và đạo hàm hàm hợp",
    difficulty: "de",
    question: "Tính đạo hàm của hàm số $y=\\frac{(\\ln x)^x}{x^{\\ln x}}$ ($x>1$).",
    solution: "$\\ln y=x\\ln(\\ln x)-(\\ln x)^2 \\Rightarrow y'=\\frac{(\\ln x)^x}{x^{\\ln x}}\\left(\\ln(\\ln x)+\\frac{1}{\\ln x}-\\frac{2\\ln x}{x}\\right)$."
  },
  {
    id: 13,
    partId: 1,
    typeId: 1,
    typeName: "Dạng 1: Đạo hàm cơ bản và đạo hàm hàm hợp",
    difficulty: "de",
    question: "Tính đạo hàm của các hàm số:\na) $f(x)=\\log_x 2$ ($x>0, x\\ne 1$);\nb) $f(x)=\\log_x(\\cos x)$ ($x\\in\\left(0,\\frac{\\pi}{2}\\right)\\setminus\\{1\\}$).",
    solution: "a) $f(x)=\\frac{\\ln 2}{\\ln x} \\Rightarrow f'(x)=-\\frac{\\ln 2}{x\\ln^2 x}$.\nb) $f(x)=\\frac{\\ln(\\cos x)}{\\ln x} \\Rightarrow f'(x)=\\frac{-\\tan x\\ln x-\\frac{1}{x}\\ln(\\cos x)}{\\ln^2 x}$."
  },
  {
    id: 14,
    partId: 1,
    typeId: 1,
    typeName: "Dạng 1: Đạo hàm cơ bản và đạo hàm hàm hợp",
    difficulty: "de",
    question: "Cho $f, g$ khả vi trên $U$ và $f(x)>0$. Thiết lập công thức đạo hàm của hàm số $y=[f(x)]^{g(x)}$.",
    solution: "Viết $y=e^{g(x)\\ln f(x)}$, lấy đạo hàm hàm hợp ta được:\n$$y'=[f(x)]^{g(x)}\\left(g'(x)\\ln f(x)+g(x)\\frac{f'(x)}{f(x)}\\right).$$"
  },
  {
    id: 15,
    partId: 1,
    typeId: 1,
    typeName: "Dạng 1: Đạo hàm cơ bản và đạo hàm hàm hợp",
    difficulty: "de",
    question: "Tính đạo hàm (nếu có) của các hàm số sau:\na) $f(x)=x|x|$;\nb) $f(x)=\\sqrt{|x|}$;\nc) $f(x)=\\ln|x|$ ($x\\ne 0$);\nd) $f(x)=\\arccos\\frac{1}{x}$ ($|x|>1$).",
    solution: "a) $f'(x)=2|x|$ với mọi $x\\in\\mathbb{R}$ (vì $f'_+(0)=f'_-(0)=0$).\nb) $f'(x)=\\frac{\\operatorname{sgn} x}{2\\sqrt{|x|}}$ ($x\\ne 0$), không khả vi tại $x=0$.\nc) $f'(x)=\\frac{1}{x}$ ($x\\ne 0$).\nd) $f'(x)=\\frac{-1}{\\sqrt{1-1/x^2}}\\left(-\\frac{1}{x^2}\\right)=\\frac{1}{|x|\\sqrt{x^2-1}}$ ($|x|>1$)."
  },

  /* ---------- Dạng 2: Câu 16 – Câu 30 (Dễ – Trung bình) ---------- */
  {
    id: 16,
    partId: 1,
    typeId: 2,
    typeName: "Dạng 2: Đạo hàm hàm ngược, hàm ẩn, hàm tham số và vi phân",
    difficulty: "de",
    question: "Tìm đạo hàm hàm ngược $x'(y)$ của hàm số $y=2x^3-1$ ($x\\ne 0$).",
    solution: "$y'=6x^2\\ne 0 \\Rightarrow x'(y)=\\frac{1}{6x^2}=\\frac{1}{6\\sqrt[3]{((y+1)/2)^2}}$."
  },
  {
    id: 17,
    partId: 1,
    typeId: 2,
    typeName: "Dạng 2: Đạo hàm hàm ngược, hàm ẩn, hàm tham số và vi phân",
    difficulty: "de",
    question: "Tìm đạo hàm hàm ngược $x'(y)$ của hàm số $y=\\cosh x$ ($x>0$).",
    solution: "$y'=\\sinh x=\\sqrt{\\cosh^2 x-1}=\\sqrt{y^2-1} \\Rightarrow x'(y)=\\frac{1}{\\sqrt{y^2-1}}$ ($y>1$)."
  },
  {
    id: 18,
    partId: 1,
    typeId: 2,
    typeName: "Dạng 2: Đạo hàm hàm ngược, hàm ẩn, hàm tham số và vi phân",
    difficulty: "de",
    question: "Dùng công thức đạo hàm hàm ngược, chứng minh $(\\arcsin x)'=\\frac{1}{\\sqrt{1-x^2}}$ với $x\\in(-1,1)$.",
    solution: "Đặt $y=\\arcsin x \\iff x=\\sin y$ với $y\\in\\left(-\\frac{\\pi}{2},\\frac{\\pi}{2}\\right)$.\nTa có $x'_y=\\cos y=\\sqrt{1-\\sin^2 y}=\\sqrt{1-x^2} \\Rightarrow y'_x=\\frac{1}{x'_y}=\\frac{1}{\\sqrt{1-x^2}}$."
  },
  {
    id: 19,
    partId: 1,
    typeId: 2,
    typeName: "Dạng 2: Đạo hàm hàm ngược, hàm ẩn, hàm tham số và vi phân",
    difficulty: "de",
    question: "Tính đạo hàm cấp 2 của hàm ngược $x''(y)$ đối với hàm số $y=x+x^5$ ($x\\in\\mathbb{R}$).",
    solution: "$y'_x=1+5x^4>0 \\Rightarrow x'_y=\\frac{1}{1+5x^4} \\Rightarrow x''_y=\\frac{-20x^3}{(1+5x^4)^2}\\cdot x'_y=\\frac{-20x^3}{(1+5x^4)^3}$."
  },
  {
    id: 20,
    partId: 1,
    typeId: 2,
    typeName: "Dạng 2: Đạo hàm hàm ngược, hàm ẩn, hàm tham số và vi phân",
    difficulty: "de",
    question: "Tính đạo hàm $y'(x)$ của hàm tham số:\n$$\\begin{cases} x(t)=e^t\\cos t \\\\ y(t)=e^t\\sin t \\end{cases}$$",
    solution: "$x'_t=e^t(\\cos t-\\sin t)$, $y'_t=e^t(\\sin t+\\cos t) \\Rightarrow y'_x=\\frac{y'_t}{x'_t}=\\frac{\\sin t+\\cos t}{\\cos t-\\sin t}$."
  },
  {
    id: 21,
    partId: 1,
    typeId: 2,
    typeName: "Dạng 2: Đạo hàm hàm ngược, hàm ẩn, hàm tham số và vi phân",
    difficulty: "trung-binh",
    question: "Tính $y'(x)$ và $y''(x)$ của hàm tham số:\n$$\\begin{cases} x(t)=e^{2t}\\sinh t \\\\ y(t)=e^{2t}\\cosh t \\end{cases}$$",
    solution: "$x'_t=e^{2t}(2\\sinh t+\\cosh t)$, $y'_t=e^{2t}(2\\cosh t+\\sinh t)$.\nSuy ra $y'_x=\\frac{2\\cosh t+\\sinh t}{2\\sinh t+\\cosh t}$ và $y''_{xx}=\\frac{(y'_x)'_t}{x'_t}=\\frac{-3}{e^{2t}(2\\sinh t+\\cosh t)^3}$."
  },
  {
    id: 22,
    partId: 1,
    typeId: 2,
    typeName: "Dạng 2: Đạo hàm hàm ngược, hàm ẩn, hàm tham số và vi phân",
    difficulty: "de",
    question: "Tính $y'(x)$ của đường cong cycloid:\n$$\\begin{cases} x=a(t-\\sin t) \\\\ y=a(1-\\cos t) \\end{cases} \\quad (t\\in(0,2\\pi))$$",
    solution: "$y'_x=\\frac{a\\sin t}{a(1-\\cos t)}=\\frac{2\\sin(t/2)\\cos(t/2)}{2\\sin^2(t/2)}=\\cot\\frac{t}{2}$."
  },
  {
    id: 23,
    partId: 1,
    typeId: 2,
    typeName: "Dạng 2: Đạo hàm hàm ngược, hàm ẩn, hàm tham số và vi phân",
    difficulty: "trung-binh",
    question: "Cho đường cong tham số $\\begin{cases} x=t^3+t \\\\ y=t^4+t^6 \\end{cases}$. Viết phương trình tiếp tuyến tại điểm $M(2;2)$.",
    solution: "Tại $M(2;2)$ giải hệ được $t=1$.\nHệ số góc tiếp tuyến: $y'_x(1)=\\left.\\frac{4t^3+6t^5}{3t^2+1}\\right|_{t=1}=\\frac{5}{2}$.\nPhương trình tiếp tuyến: $y=\\frac{5}{2}(x-2)+2=\\frac{5}{2}x-3$."
  },
  {
    id: 24,
    partId: 1,
    typeId: 2,
    typeName: "Dạng 2: Đạo hàm hàm ngược, hàm ẩn, hàm tham số và vi phân",
    difficulty: "trung-binh",
    question: "Tính $y''$ của hàm ẩn $y=y(x)$ xác định từ phương trình $x^2+y^4=10$.",
    solution: "Đạo hàm theo $x$: $2x+4y^3 y'=0 \\Rightarrow y'=-\\frac{x}{2y^3}$.\nĐạo hàm tiếp lần hai: $y''=-\\frac{y^3-3xy^2 y'}{2y^6}=-\\frac{2y^4+3x^2}{4y^7}$."
  },
  {
    id: 25,
    partId: 1,
    typeId: 2,
    typeName: "Dạng 2: Đạo hàm hàm ngược, hàm ẩn, hàm tham số và vi phân",
    difficulty: "trung-binh",
    question: "Tính $y'$ của hàm ẩn $y=y(x)$ xác định từ phương trình $x^y=y^x$ ($x>0, y>0$).",
    solution: "Lấy logarit tự nhiên hai vế: $y\\ln x=x\\ln y$.\nĐạo hàm hai vế theo $x$: $y'\\ln x+\\frac{y}{x}=\\ln y+\\frac{x}{y}y' \\Rightarrow y'=\\frac{\\ln y-y/x}{\\ln x-x/y}$."
  },
  {
    id: 26,
    partId: 1,
    typeId: 2,
    typeName: "Dạng 2: Đạo hàm hàm ngược, hàm ẩn, hàm tham số và vi phân",
    difficulty: "de",
    question: "Cho hàm số $y=\\ln\\frac{e^x+1}{e^x-1}$. Hãy tính vi phân $dy$.",
    solution: "$y'=\\frac{e^x}{e^x+1}-\\frac{e^x}{e^x-1}=\\frac{-2e^x}{e^{2x}-1} \\Rightarrow dy=\\frac{-2e^x}{e^{2x}-1}\\,dx$."
  },
  {
    id: 27,
    partId: 1,
    typeId: 2,
    typeName: "Dạng 2: Đạo hàm hàm ngược, hàm ẩn, hàm tham số và vi phân",
    difficulty: "de",
    question: "Tính tỉ số vi phân $\\frac{d(\\sin x)}{d(\\cos x)}$ ($x\\ne k\\pi$).",
    solution: "$\\frac{d(\\sin x)}{d(\\cos x)}=\\frac{\\cos x\\,dx}{-\\sin x\\,dx}=-\\cot x$."
  },
  {
    id: 28,
    partId: 1,
    typeId: 2,
    typeName: "Dạng 2: Đạo hàm hàm ngược, hàm ẩn, hàm tham số và vi phân",
    difficulty: "trung-binh",
    question: "Áp dụng vi phân để tính gần đúng:\na) $\\sqrt[5]{\\frac{2-0{,}15}{2+0{,}15}}$;\nb) $\\arcsin(0{,}51)$;\nc) $\\sin 29^\\circ$.",
    solution: "a) Chọn $f(x)=\\sqrt[5]{\\frac{2-x}{2+x}}$, $x_0=0$, $\\Delta x=0{,}15$. Có $f(0)=1$, $f'(0)=-\\frac{1}{5} \\Rightarrow f(0{,}15)\\approx 1-\\frac{1}{5}(0{,}15)=0{,}97$.\nb) Chọn $f(x)=\\arcsin x$, $x_0=0{,}5$, $\\Delta x=0{,}01 \\Rightarrow \\arcsin(0{,}51)\\approx \\frac{\\pi}{6}+\\frac{0{,}01}{\\sqrt{0{,}75}}\\approx 0{,}5351$.\nc) Chọn $f(x)=\\sin x$, $x_0=\\frac{\\pi}{6}$, $\\Delta x=-\\frac{\\pi}{180} \\Rightarrow \\sin 29^\\circ\\approx \\frac{1}{2}-\\frac{\\sqrt{3}\\pi}{360}\\approx 0{,}4849$."
  },
  {
    id: 29,
    partId: 1,
    typeId: 2,
    typeName: "Dạng 2: Đạo hàm hàm ngược, hàm ẩn, hàm tham số và vi phân",
    difficulty: "trung-binh",
    question: "Cho hàm hai biến $z=50x^{1/4}y^{3/4}$ ($x,y>0$). Dùng vi phân toàn phần xác định sự thay đổi của $z$ (theo phần trăm) khi $x$ tăng $3\\%$ và $y$ giảm $2\\%$.",
    solution: "Lấy vi phân logarit: $\\frac{dz}{z}=\\frac{1}{4}\\frac{dx}{x}+\\frac{3}{4}\\frac{dy}{y}=\\frac{1}{4}(3\\%)+\\frac{3}{4}(-2\\%)=-0{,}75\\%$.\nVậy $z$ giảm khoảng $0{,}75\\%$."
  },
  {
    id: 30,
    partId: 1,
    typeId: 2,
    typeName: "Dạng 2: Đạo hàm hàm ngược, hàm ẩn, hàm tham số và vi phân",
    difficulty: "trung-binh",
    question: "Cho $y=f(x^2)$ với $f$ là hàm khả vi cấp hai. Tính vi phân cấp hai $d^2 y$.",
    solution: "$dy=2xf'(x^2)\\,dx \\Rightarrow d^2 y=2\\left[f'(x^2)+2x^2 f''(x^2)\\right]dx^2$."
  },

  /* ---------- Dạng 3: Câu 31 – Câu 44 (Trung bình) ---------- */
  {
    id: 31,
    partId: 1,
    typeId: 3,
    typeName: "Dạng 3: Xét tính liên tục và tính khả vi của hàm số",
    difficulty: "trung-binh",
    question: "Tính đạo hàm của hàm số:\n$$f(x)=\\begin{cases} \\dfrac{\\sin x}{x} & (x\\ne 0), \\\\ 1 & (x=0). \\end{cases}$$",
    solution: "Với $x\\ne 0$: $f'(x)=\\frac{x\\cos x-\\sin x}{x^2}$.\nTại $x=0$: $f'(0)=\\lim_{x\\to 0}\\frac{\\frac{\\sin x}{x}-1}{x}=\\lim_{x\\to 0}\\frac{\\sin x-x}{x^2}=0$."
  },
  {
    id: 32,
    partId: 1,
    typeId: 3,
    typeName: "Dạng 3: Xét tính liên tục và tính khả vi của hàm số",
    difficulty: "de",
    question: "Xét tính khả vi của hàm số $f(x)=|x|$ tại điểm $x_0=0$.",
    solution: "Ta có $f'_+(0)=1$ và $f'_-(0)=-1$. Do $f'_+(0)\\ne f'_-(0)$ nên $f$ không khả vi tại $x_0=0$."
  },
  {
    id: 33,
    partId: 1,
    typeId: 3,
    typeName: "Dạng 3: Xét tính liên tục và tính khả vi của hàm số",
    difficulty: "trung-binh",
    question: "Cho hàm số $f(x)=\\begin{cases} \\dfrac{\\sin^3 x}{x} & (x\\ne 0), \\\\ a & (x=0). \\end{cases}$ Tìm $a$ để hàm số liên tục tại $x=0$, sau đó xét tính khả vi tại $x=0$.",
    solution: "Liên tục tại $0 \\Rightarrow a=\\lim_{x\\to 0}\\frac{\\sin^3 x}{x}=0$.\nKhi đó $f'(0)=\\lim_{x\\to 0}\\frac{\\sin^3 x}{x^2}=0$, nên hàm khả vi tại $x=0$."
  },
  {
    id: 34,
    partId: 1,
    typeId: 3,
    typeName: "Dạng 3: Xét tính liên tục và tính khả vi của hàm số",
    difficulty: "trung-binh",
    question: "Tìm $a, b$ để hàm số $f(x)=\\begin{cases} e^x & (x\\le 0), \\\\ x^2+ax+b & (x>0) \\end{cases}$ có đạo hàm trên toàn trục số $\\mathbb{R}$.",
    solution: "Liên tục tại $0 \\Rightarrow b=e^0=1$.\nKhả vi tại $0 \\Rightarrow f'_-(0)=f'_+(0) \\iff 1=a$.\nVậy $a=1, b=1$."
  },
  {
    id: 35,
    partId: 1,
    typeId: 3,
    typeName: "Dạng 3: Xét tính liên tục và tính khả vi của hàm số",
    difficulty: "trung-binh",
    question: "Tìm $a, b$ để hàm số $f(x)=\\begin{cases} 1-\\cos x & (x>0), \\\\ ax^2+bx & (x\\le 0) \\end{cases}$ khả vi tại $x=0$.",
    solution: "Hàm luôn liên tục tại $0$ vì $\\lim_{x\\to 0^+}(1-\\cos x)=0=f(0)$.\nĐạo hàm một phía tại $0$: $f'_-(0)=b$ và $f'_+(0)=\\lim_{x\\to 0^+}\\frac{1-\\cos x}{x}=0$.\nSuy ra $b=0$ và $a\\in\\mathbb{R}$ tùy ý."
  },
  {
    id: 36,
    partId: 1,
    typeId: 3,
    typeName: "Dạng 3: Xét tính liên tục và tính khả vi của hàm số",
    difficulty: "trung-binh",
    question: "Tìm $a, b$ để hàm số $f(x)=\\begin{cases} ax+b & (x\\le 0), \\\\ \\dfrac{2\\sin^2 x}{x} & (x>0) \\end{cases}$ khả vi trên $\\mathbb{R}$.",
    solution: "Liên tục tại $0 \\Rightarrow b=\\lim_{x\\to 0^+}\\frac{2\\sin^2 x}{x}=0$.\nKhả vi tại $0 \\Rightarrow a=f'_-(0)=f'_+(0)=\\lim_{x\\to 0^+}\\frac{2\\sin^2 x}{x^2}=2$.\nVậy $a=2, b=0$."
  },
  {
    id: 37,
    partId: 1,
    typeId: 3,
    typeName: "Dạng 3: Xét tính liên tục và tính khả vi của hàm số",
    difficulty: "trung-binh",
    question: "Tìm $b$ để hàm số $f(x)=\\begin{cases} x^2\\arctan\\dfrac{1}{x} & (x\\ne 0), \\\\ b & (x=0) \\end{cases}$ khả vi tại $x=0$.",
    solution: "Liên tục tại $0 \\Rightarrow b=\\lim_{x\\to 0} x^2\\arctan\\frac{1}{x}=0$.\nKhi đó $f'(0)=\\lim_{x\\to 0} x\\arctan\\frac{1}{x}=0$. Vậy $b=0$."
  },
  {
    id: 38,
    partId: 1,
    typeId: 3,
    typeName: "Dạng 3: Xét tính liên tục và tính khả vi của hàm số",
    difficulty: "trung-binh",
    question: "Tìm $a$ để hàm số $f(x)=\\begin{cases} \\dfrac{1}{x}-\\dfrac{1}{e^x-1} & (x\\ne 0), \\\\ a & (x=0) \\end{cases}$ khả vi tại $x=0$.",
    solution: "Liên tục tại $0 \\Rightarrow a=\\lim_{x\\to 0}\\frac{e^x-1-x}{x(e^x-1)}=\\frac{1}{2}$.\nKhi đó $f'(0)=\\lim_{x\\to 0}\\frac{2(e^x-1-x)-x(e^x-1)}{2x^2(e^x-1)}=-\\frac{1}{12}$. Vậy $a=\\frac{1}{2}$."
  },
  {
    id: 39,
    partId: 1,
    typeId: 3,
    typeName: "Dạng 3: Xét tính liên tục và tính khả vi của hàm số",
    difficulty: "trung-binh",
    question: "Cho $f(x)=\\begin{cases} x^2\\cos\\dfrac{2}{x} & (x\\ne 0), \\\\ 0 & (x=0). \\end{cases}$ Chứng minh $f$ khả vi trên $\\mathbb{R}$ và xét tính liên tục của $f'(x)$ trên $\\mathbb{R}$.",
    solution: "Với $x\\ne 0$: $f'(x)=2x\\cos\\frac{2}{x}+2\\sin\\frac{2}{x}$.\nTại $0$: $f'(0)=\\lim_{x\\to 0} x\\cos\\frac{2}{x}=0$. Do đó $f$ khả vi trên $\\mathbb{R}$.\nTuy nhiên $\\lim_{x\\to 0} f'(x)$ không tồn tại nên $f'(x)$ gián đoạn loại 2 tại $x=0$ (liên tục trên $\\mathbb{R}\\setminus\\{0\\}$)."
  },
  {
    id: 40,
    partId: 1,
    typeId: 3,
    typeName: "Dạng 3: Xét tính liên tục và tính khả vi của hàm số",
    difficulty: "trung-binh",
    question: "Chứng minh hàm số $f(x)=|x-a|\\varphi(x)$ (với $\\varphi$ liên tục tại $a$ và $\\varphi(a)\\ne 0$) không khả vi tại $x=a$.",
    solution: "Ta có $f'_+(a)=\\lim_{x\\to a^+}\\frac{(x-a)\\varphi(x)}{x-a}=\\varphi(a)$ và $f'_-(a)=\\lim_{x\\to a^-}\\frac{-(x-a)\\varphi(x)}{x-a}=-\\varphi(a)$.\nVì $\\varphi(a)\\ne 0$ nên $f'_+(a)\\ne f'_-(a)$, suy ra $f$ không khả vi tại $a$."
  },
  {
    id: 41,
    partId: 1,
    typeId: 3,
    typeName: "Dạng 3: Xét tính liên tục và tính khả vi của hàm số",
    difficulty: "trung-binh",
    question: "Xác định $a, b, c, d$ để các hàm số sau khả vi trên $\\mathbb{R}$:\na) $f(x)=\\begin{cases} 4x & (x\\le 0), \\\\ ax^2+bx+c & (0<x<1), \\\\ 3-2x & (x\\ge 1); \\end{cases}$\nb) $f(x)=\\begin{cases} ax+b & (x\\le 0), \\\\ cx^2+dx & (0<x\\le 1), \\\\ 1-\\dfrac{1}{x} & (x>1). \\end{cases}$",
    solution: "a) Liên tục và khả vi tại $0$ cho $c=0, b=4$. Liên tục và khả vi tại $1$ cho $a+b+c=1$ và $2a+b=-2 \\Rightarrow a=-3$. Vậy $a=-3, b=4, c=0$.\nb) Tại $0$: $b=0, a=d$. Tại $1$: $c+d=0$ và $2c+d=1 \\Rightarrow c=1, d=-1$. Vậy $b=0, a=d=-1, c=1$."
  },
  {
    id: 42,
    partId: 1,
    typeId: 3,
    typeName: "Dạng 3: Xét tính liên tục và tính khả vi của hàm số",
    difficulty: "trung-binh",
    question: "Nghiên cứu tính khả vi trên $\\mathbb{R}$ của các hàm số:\na) $f(x)=\\begin{cases} x^2 e^{-x^2} & (|x|\\le 1), \\\\ \\dfrac{1}{e} & (|x|>1); \\end{cases}$\nb) $f(x)=\\begin{cases} \\arctan\\dfrac{1}{|x|} & (x\\ne 0), \\\\ \\dfrac{\\pi}{2} & (x=0). \\end{cases}$",
    solution: "a) Khả vi trên toàn $\\mathbb{R}$ (vì liên tục tại $x=\\pm 1$, $f'_-(1)=f'_+(1)=0$ và do hàm chẵn nên $f'(-1)=0$).\nb) Khả vi trên $\\mathbb{R}\\setminus\\{0\\}$; không khả vi tại $x=0$ vì $f'_+(0)=-1\\ne 1=f'_-(0)$."
  },
  {
    id: 43,
    partId: 1,
    typeId: 3,
    typeName: "Dạng 3: Xét tính liên tục và tính khả vi của hàm số",
    difficulty: "trung-binh",
    question: "Xét tính khả vi tại $x=0$ của hàm số:\n$$f(x)=\\begin{cases} \\dfrac{1}{x\\ln 2}-\\dfrac{1}{2^x-1} & (x\\ne 0), \\\\ \\dfrac{1}{2} & (x=0). \\end{cases}$$",
    solution: "Đặt $t=2^x-1 \\Rightarrow x\\ln 2=\\ln(1+t)$.\nTa có $f'(0)=\\lim_{t\\to 0}\\frac{\\ln 2\\,(2t-2\\ln(1+t)-t\\ln(1+t))}{2t\\ln^2(1+t)}=-\\frac{\\ln 2}{12}$.\nVậy $f$ khả vi tại $x=0$."
  },
  {
    id: 44,
    partId: 1,
    typeId: 3,
    typeName: "Dạng 3: Xét tính liên tục và tính khả vi của hàm số",
    difficulty: "kha",
    question: "Chứng minh hàm số $f(x)=\\begin{cases} e^{-1/x^2} & (x\\ne 0), \\\\ 0 & (x=0) \\end{cases}$ khả vi vô hạn lần tại $x=0$ và $f^{(n)}(0)=0$ với mọi $n\\in\\mathbb{N}^*$.",
    solution: "Bằng quy nạp chứng minh với $x\\ne 0$: $f^{(n)}(x)=Q_{3n}(1/x)e^{-1/x^2}$ (với $Q_{3n}$ là đa thức bậc $3n$).\nDo $\\lim_{x\\to 0} x^{-m}e^{-1/x^2}=0$ ($\\forall m\\in\\mathbb{N}$) nên theo định nghĩa đạo hàm và quy nạp ta suy ra $f^{(n)}(0)=0$ với mọi $n\\in\\mathbb{N}^*$."
  },

  /* ---------- Dạng 4: Câu 45 – Câu 60 (Trung bình – Khá) ---------- */
  {
    id: 45,
    partId: 1,
    typeId: 4,
    typeName: "Dạng 4: Đạo hàm cấp cao và công thức Leibniz",
    difficulty: "de",
    question: "Tính đạo hàm cấp 1 và cấp 2 của hàm số $y=\\tan(x^2+1)$.",
    solution: "$y'=\\frac{2x}{\\cos^2(x^2+1)}$;\n$y''=\\frac{2\\cos(x^2+1)+8x^2\\sin(x^2+1)}{\\cos^3(x^2+1)}$."
  },
  {
    id: 46,
    partId: 1,
    typeId: 4,
    typeName: "Dạng 4: Đạo hàm cấp cao và công thức Leibniz",
    difficulty: "de",
    question: "Tính đạo hàm cấp 4 của các hàm số:\na) $R(t)=3t^2+8t^{1/2}+e^t$;\nb) $y=\\cos x$;\nc) $f(y)=\\sin(3y)+e^{-2y}+\\ln(7y)$.",
    solution: "a) $R^{(4)}(t)=-\\frac{15}{2}t^{-7/2}+e^t$.\nb) $y^{(4)}=\\cos x$.\nc) $f^{(4)}(y)=81\\sin(3y)+16e^{-2y}-6y^{-4}$."
  },
  {
    id: 47,
    partId: 1,
    typeId: 4,
    typeName: "Dạng 4: Đạo hàm cấp cao và công thức Leibniz",
    difficulty: "trung-binh",
    question: "Tính đạo hàm cấp 3 của các hàm số:\na) $y=\\sin x\\cdot\\ln(x+1)$;\nb) $y=x^3\\sin x$.",
    solution: "a) $y^{(3)}=\\frac{2\\sin x}{(x+1)^3}-\\frac{3\\cos x}{(x+1)^2}-\\frac{3\\sin x}{x+1}-\\cos x\\ln(x+1)$.\nb) $y^{(3)}=-x^3\\cos x-9x^2\\sin x+18x\\cos x+6\\sin x$."
  },
  {
    id: 48,
    partId: 1,
    typeId: 4,
    typeName: "Dạng 4: Đạo hàm cấp cao và công thức Leibniz",
    difficulty: "trung-binh",
    question: "Tính đạo hàm cấp 3 của hàm số $y=xf'(a-x)+3f(a-x)$ ($a$ là hằng số).",
    solution: "Dùng công thức Leibniz cho $xf'(a-x)$: $(xf'(a-x))^{(3)}=-xf^{(4)}(a-x)+3f^{(3)}(a-x)$.\nCộng với $(3f(a-x))^{(3)}=-3f^{(3)}(a-x)$ ta được $y^{(3)}=-xf^{(4)}(a-x)$."
  },
  {
    id: 49,
    partId: 1,
    typeId: 4,
    typeName: "Dạng 4: Đạo hàm cấp cao và công thức Leibniz",
    difficulty: "de",
    question: "Tính đạo hàm cấp $n$ của các hàm cơ bản: $y=x^\\alpha$; $y=\\frac{1}{x+a}$; $y=\\sin(ax+b)$; $y=\\cos(ax+b)$; $y=e^{ax}$.",
    solution: "• $(x^\\alpha)^{(n)}=\\alpha(\\alpha-1)\\cdots(\\alpha-n+1)x^{\\alpha-n}$;\n• $\\left(\\frac{1}{x+a}\\right)^{(n)}=\\frac{(-1)^n n!}{(x+a)^{n+1}}$;\n• $(\\sin(ax+b))^{(n)}=a^n\\sin\\!\\left(ax+b+\\frac{n\\pi}{2}\\right)$;\n• $(\\cos(ax+b))^{(n)}=a^n\\cos\\!\\left(ax+b+\\frac{n\\pi}{2}\\right)$;\n• $(e^{ax})^{(n)}=a^n e^{ax}$."
  },
  {
    id: 50,
    partId: 1,
    typeId: 4,
    typeName: "Dạng 4: Đạo hàm cấp cao và công thức Leibniz",
    difficulty: "trung-binh",
    question: "Tính đạo hàm cấp $n$ của:\na) $y=(x^2+1)e^x$;\nb) $y=e^x\\sin x$.",
    solution: "a) $y^{(n)}=(x^2+2nx+n(n-1)+1)e^x$.\nb) $y^{(n)}=e^x\\sum_{k=0}^{n}\\binom{n}{k}\\sin\\!\\left(x+k\\frac{\\pi}{2}\\right)=2^{n/2}e^x\\sin\\!\\left(x+n\\frac{\\pi}{4}\\right)$."
  },
  {
    id: 51,
    partId: 1,
    typeId: 4,
    typeName: "Dạng 4: Đạo hàm cấp cao và công thức Leibniz",
    difficulty: "trung-binh",
    question: "Tính đạo hàm cấp $n$ của các hàm phân thức:\na) $y=\\frac{1}{x^2-1}$;\nb) $y=\\frac{1}{x^2-4}$;\nc) $y=\\frac{x^2}{1-x}$ (suy ra $y^{(8)}$).",
    solution: "a) $y^{(n)}=\\frac{(-1)^n n!}{2}\\left(\\frac{1}{(x-1)^{n+1}}-\\frac{1}{(x+1)^{n+1}}\\right)$.\nb) $y^{(n)}=\\frac{(-1)^n n!}{4}\\left(\\frac{1}{(x-2)^{n+1}}-\\frac{1}{(x+2)^{n+1}}\\right)$.\nc) Viết $y=-x-1+\\frac{1}{1-x} \\Rightarrow y^{(n)}=\\frac{n!}{(1-x)^{n+1}}$ ($n\\ge 2$) $\\Rightarrow y^{(8)}=\\frac{40320}{(1-x)^9}$."
  },
  {
    id: 52,
    partId: 1,
    typeId: 4,
    typeName: "Dạng 4: Đạo hàm cấp cao và công thức Leibniz",
    difficulty: "trung-binh",
    question: "Tính đạo hàm cấp $n$ ($n\\ge 1$) của các hàm lượng giác:\na) $y=\\sin^2 x$;\nb) $y=\\sin^4 x+\\cos^4 x$;\nc) $y=\\sin(ax)\\sin(bx)$.",
    solution: "a) $y=\\frac{1-\\cos 2x}{2} \\Rightarrow y^{(n)}=-2^{n-1}\\cos\\!\\left(2x+\\frac{n\\pi}{2}\\right)$.\nb) $y=\\frac{3+\\cos 4x}{4} \\Rightarrow y^{(n)}=4^{n-1}\\cos\\!\\left(4x+\\frac{n\\pi}{2}\\right)$.\nc) $y=\\frac{\\cos((a-b)x)-\\cos((a+b)x)}{2} \\Rightarrow y^{(n)}=\\frac{(a-b)^n}{2}\\cos\\!\\left((a-b)x+\\frac{n\\pi}{2}\\right)-\\frac{(a+b)^n}{2}\\cos\\!\\left((a+b)x+\\frac{n\\pi}{2}\\right)$."
  },
  {
    id: 53,
    partId: 1,
    typeId: 4,
    typeName: "Dạng 4: Đạo hàm cấp cao và công thức Leibniz",
    difficulty: "trung-binh",
    question: "Tính đạo hàm cấp $n$ của:\na) $y=(2x^2-x+3)\\sin(2x+1)$;\nb) $y=x^2\\cos 2x$.",
    solution: "Áp dụng công thức Leibniz:\na) $y^{(n)}=(2x^2-x+3)2^n\\sin\\!\\left(2x+1+\\frac{n\\pi}{2}\\right)+n(4x-1)2^{n-1}\\sin\\!\\left(2x+1+\\frac{(n-1)\\pi}{2}\\right)+2n(n-1)2^{n-2}\\sin\\!\\left(2x+1+\\frac{(n-2)\\pi}{2}\\right)$.\nb) $y^{(n)}=2^n\\left(x^2-\\frac{n(n-1)}{4}\\right)\\cos\\!\\left(2x+\\frac{n\\pi}{2}\\right)+n2^n x\\sin\\!\\left(2x+\\frac{n\\pi}{2}\\right)$."
  },
  {
    id: 54,
    partId: 1,
    typeId: 4,
    typeName: "Dạng 4: Đạo hàm cấp cao và công thức Leibniz",
    difficulty: "trung-binh",
    question: "Tính các đạo hàm cấp cao sau:\na) $\\left(\\frac{1}{x^2-x}\\right)^{(60)}$;\nb) $\\left(\\frac{1}{x^2+x}\\right)^{(50)}$;\nc) $(x^2\\sin 2x)^{(50)}$;\nd) $(x^2\\cos 2x)^{(60)}$.",
    solution: "a) $60!\\left(\\frac{1}{(x-1)^{61}}-\\frac{1}{x^{61}}\\right)$.\nb) $50!\\left(\\frac{1}{x^{51}}-\\frac{1}{(x+1)^{51}}\\right)$.\nc) $-2^{50}x^2\\sin 2x+100\\cdot 2^{49}x\\cos 2x+2450\\cdot 2^{48}\\sin 2x$.\nd) $2^{60}x^2\\cos 2x+120\\cdot 2^{59}x\\sin 2x-3540\\cdot 2^{58}\\cos 2x$."
  },
  {
    id: 55,
    partId: 1,
    typeId: 4,
    typeName: "Dạng 4: Đạo hàm cấp cao và công thức Leibniz",
    difficulty: "trung-binh",
    question: "Tính đạo hàm cấp 10 của hàm số $y=\\frac{x+1}{\\sqrt{x-1}}$.",
    solution: "Dùng công thức Leibniz cho $(x+1)(x-1)^{-1/2}$:\n$$y^{(10)}=(x+1)\\big((x-1)^{-1/2}\\big)^{(10)}+10\\big((x-1)^{-1/2}\\big)^{(9)}=\\frac{1\\cdot 3\\cdots 17}{2^{10}\\sqrt{(x-1)^{21}}}(39-x).$$"
  },
  {
    id: 56,
    partId: 1,
    typeId: 4,
    typeName: "Dạng 4: Đạo hàm cấp cao và công thức Leibniz",
    difficulty: "trung-binh",
    question: "Tìm đạo hàm cấp $n$ của hàm số $y=\\frac{1+x}{\\sqrt{1-x}}$ và suy ra $y^{(100)}$.",
    solution: "Viết $y=-(1-x)^{1/2}+2(1-x)^{-1/2}$. Suy ra với $n\\ge 2$:\n$$y^{(n)}=\\frac{(2n-3)!!+2(2n-1)!!}{2^n}(1-x)^{-n-1/2}.$$\nThay $n=100$: $y^{(100)}=\\frac{197!!+2\\cdot 199!!}{2^{100}}(1-x)^{-201/2}$."
  },
  {
    id: 57,
    partId: 1,
    typeId: 4,
    typeName: "Dạng 4: Đạo hàm cấp cao và công thức Leibniz",
    difficulty: "kha",
    question: "Cho $y=\\arctan x$. Tính $y^{(n)}$ theo $y$ và chứng minh $y^{(n)}=(n-1)!\\cos^n y\\sin\\!\\left(n\\left(y+\\frac{\\pi}{2}\\right)\\right)$.",
    solution: "Quy nạp theo $n$: với $n=1$ có $y'=\\frac{1}{1+x^2}=\\cos^2 y=\\cos y\\sin\\!\\left(y+\\frac{\\pi}{2}\\right)$.\nGiả sử đúng đến $n$, lấy đạo hàm hai vế theo $x$ kết hợp $y'=\\cos^2 y$ và công thức cộng lượng giác suy ra đúng với $n+1$."
  },
  {
    id: 58,
    partId: 1,
    typeId: 4,
    typeName: "Dạng 4: Đạo hàm cấp cao và công thức Leibniz",
    difficulty: "kha",
    question: "Chứng minh $f(x)=\\arctan x$ thỏa mãn $(1+x^2)f^{(n)}(x)+2(n-1)xf^{(n-1)}(x)+(n-1)(n-2)f^{(n-2)}(x)=0$ ($n\\ge 2$). Suy ra $f^{(2m)}(0)$ và $f^{(2m+1)}(0)$.",
    solution: "Đạo hàm $(n-1)$ lần đẳng thức $(1+x^2)f'(x)=1$ bằng công thức Leibniz ta được hệ thức cần chứng minh.\nCho $x=0$: $f^{(n)}(0)=-(n-1)(n-2)f^{(n-2)}(0)$, kết hợp $f(0)=0, f'(0)=1$ suy ra $f^{(2m)}(0)=0$ và $f^{(2m+1)}(0)=(-1)^m(2m)!$."
  },
  {
    id: 59,
    partId: 1,
    typeId: 4,
    typeName: "Dạng 4: Đạo hàm cấp cao và công thức Leibniz",
    difficulty: "kha",
    question: "Cho $f(x)=\\sqrt{x^2-1}$ ($x>1$). Chứng minh $f^{(n)}(x)>0$ nếu $n$ lẻ và $f^{(n)}(x)<0$ nếu $n$ chẵn.",
    solution: "Đạo hàm $n$ lần ($n\\ge 3$) đẳng thức $f^2(x)=x^2-1$ bằng công thức Leibniz:\n$$2f(x)f^{(n)}(x)+\\sum_{k=1}^{n-1}\\binom{n}{k}f^{(k)}(x)f^{(n-k)}(x)=0.$$\nKiểm tra trực tiếp $f'(x)>0, f''(x)<0$, rồi chứng minh bằng quy nạp theo $n$ (mọi số hạng trong tổng đều cùng dấu nên rút ra dấu ngược lại của $f^{(n)}$)."
  },
  {
    id: 60,
    partId: 1,
    typeId: 4,
    typeName: "Dạng 4: Đạo hàm cấp cao và công thức Leibniz",
    difficulty: "kha",
    question: "Cho $f$ khả vi đến cấp $n$ trên $(0,+\\infty)$. Chứng minh:\n$$\\frac{1}{x^{n+1}}f^{(n)}\\!\\left(\\frac{1}{x}\\right)=(-1)^n\\left(x^{n-1}f\\!\\left(\\frac{1}{x}\\right)\\right)^{(n)} \\quad (\\forall x>0).$$",
    solution: "Chứng minh bằng quy nạp theo $n$: tách\n$$(-1)^{n+1}\\left(x^n f(1/x)\\right)^{(n+1)}=(-1)^{n+1}\\left(nx^{n-1}f(1/x)-x^{n-2}f'(1/x)\\right)^{(n)}$$\nrồi áp dụng giả thiết quy nạp cho $f$ (cấp $n$) và cho $f'$ (cấp $n-1$)."
  }
);
