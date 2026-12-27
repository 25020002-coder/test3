/* Tập 5/5: Chứng minh Bất đẳng thức bằng Đạo hàm, Taylor & Đánh giá nâng cao (Câu 236 – Câu 285) */
window.GT1_DATA = window.GT1_DATA || { parts: [], questions: [] };

window.GT1_DATA.parts.push({
  partId: 5,
  title: "Tập 5/5: Chứng minh Bất đẳng thức bằng Đạo hàm, Taylor & Đánh giá nâng cao",
  theoryHtml:
    "<h3>1.1 Bốn phương pháp giải tích cốt lõi</h3>" +
    "<ol>" +
    "<li><strong>Khảo sát tính đơn điệu và cực trị:</strong> Để chứng minh $f(x)\\ge g(x)$ trên $[a,b)$, xét hàm hiệu $h(x)=f(x)-g(x)$. Nếu $h(a)\\ge 0$ và $h'(x)\\ge 0$ trên $(a,b)$ thì $h(x)\\ge 0$. Nếu $h'(x)$ chưa rõ dấu, tiếp tục xét $h''(x), h'''(x),\\dots$</li>" +
    "<li><strong>Dùng định lý Lagrange và Cauchy:</strong> So sánh tỉ số $\\dfrac{f(x)-f(a)}{x-a}=f'(c)$ hoặc $\\dfrac{f(x)-f(a)}{g(x)-g(a)}=\\dfrac{f'(c)}{g'(c)}$ với hằng số hoặc với một biểu thức đơn giản hơn.</li>" +
    "<li><strong>Dùng công thức Taylor với phần dư Lagrange:</strong> $$f(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+\\frac{f^{(n+1)}(c)}{(n+1)!}(x-x_0)^{n+1}.$$ Nếu xác định được dấu của $f^{(n+1)}(c)$ trên khoảng đang xét thì ta chặn trên hoặc chặn dưới được $f(x)$ bởi đa thức Taylor bậc $n$.</li>" +
    "<li><strong>Dùng tính lồi và bất đẳng thức Jensen:</strong> Nếu $f''(x)\\ge 0$ trên $(a,b)$ thì với mọi $\\lambda_i\\ge 0$, $\\sum_{i=1}^{n}\\lambda_i=1$: $$f\\!\\left(\\sum_{i=1}^{n}\\lambda_i x_i\\right)\\le\\sum_{i=1}^{n}\\lambda_i f(x_i).$$</li>" +
    "</ol>" +
    "<h3>1.2 Một số bất đẳng thức kinh điển cần nhớ</h3>" +
    "<ul class=\"formulas\">" +
    "<li>$e^x\\ge 1+x$<br>($\\forall x\\in\\mathbb{R}$, dấu bằng khi $x=0$)</li>" +
    "<li>$x-\\dfrac{x^2}{2}\\le\\ln(1+x)\\le x$<br>($\\forall x\\ge 0$)</li>" +
    "<li>$\\dfrac{2}{\\pi}x\\le\\sin x\\le x$<br>($\\forall x\\in\\left[0,\\dfrac{\\pi}{2}\\right]$)</li>" +
    "<li>$1-\\dfrac{x^2}{2!}\\le\\cos x\\le 1-\\dfrac{x^2}{2!}+\\dfrac{x^4}{4!}$<br>($\\forall x\\in\\mathbb{R}$)</li>" +
    "<li>$(1+x)^\\alpha>1+\\alpha x$ (Bernoulli)<br>($x>-1,\\ x\\ne 0$; $\\alpha>1$ hoặc $\\alpha<0$)</li>" +
    "</ul>"
});

window.GT1_DATA.questions.push(
  /* ---------- Dạng 18: Câu 236 – Câu 250 (Khá) ---------- */
  {
    id: 236,
    partId: 5,
    typeId: 18,
    typeName: "Dạng 18: Bất đẳng thức mũ, logarit và đại số cơ bản",
    difficulty: "kha",
    question: "Chứng minh bất đẳng thức $x-\\frac{x^2}{2}\\le\\ln(1+x)\\le x$ với mọi $x\\ge 0$.",
    solution: "• Xét $g(x)=\\ln(1+x)-x \\Rightarrow g'(x)=\\frac{-x}{1+x}\\le 0 \\Rightarrow g(x)\\le g(0)=0$.\n• Xét $h(x)=\\ln(1+x)-x+\\frac{x^2}{2} \\Rightarrow h'(x)=\\frac{x^2}{1+x}\\ge 0 \\Rightarrow h(x)\\ge h(0)=0$."
  },
  {
    id: 237,
    partId: 5,
    typeId: 18,
    typeName: "Dạng 18: Bất đẳng thức mũ, logarit và đại số cơ bản",
    difficulty: "kha",
    question: "Chứng minh bất đẳng thức $2x\\arctan x\\ge\\ln(1+x^2)$ với mọi $x\\in\\mathbb{R}$.",
    solution: "Hàm $f(x)=2x\\arctan x-\\ln(1+x^2)$ là hàm chẵn nên chỉ cần xét $x\\ge 0$.\nTa có $f'(x)=2\\arctan x\\ge 0$ ($\\forall x\\ge 0$) $\\Rightarrow f(x)\\ge f(0)=0$."
  },
  {
    id: 238,
    partId: 5,
    typeId: 18,
    typeName: "Dạng 18: Bất đẳng thức mũ, logarit và đại số cơ bản",
    difficulty: "kha",
    question: "Chứng minh $e^x\\ge 1+x$ với mọi $x\\in\\mathbb{R}$. Từ đó chứng minh bất đẳng thức AM-GM cho $n$ số không âm $a_1,\\dots,a_n$.",
    solution: "Hàm $f(x)=e^x-1-x$ có $f'(x)=e^x-1=0\\iff x=0$, đạt GTNN tại $x=0 \\Rightarrow e^x\\ge 1+x$.\nVới $A=\\frac{1}{n}\\sum_{k=1}^{n}a_k>0$, nhân $n$ bất đẳng thức $e^{a_k/A-1}\\ge\\frac{a_k}{A}$ ($k=1,\\dots,n$) ta được:\n$$e^{0}=1\\ge\\frac{\\prod_{k=1}^{n}a_k}{A^n} \\Rightarrow A\\ge\\sqrt[n]{\\prod_{k=1}^{n}a_k}.$$"
  },
  {
    id: 239,
    partId: 5,
    typeId: 18,
    typeName: "Dạng 18: Bất đẳng thức mũ, logarit và đại số cơ bản",
    difficulty: "kha",
    question: "Chứng minh $xy\\le e^x+y(\\ln y-1)$ với mọi $x\\in\\mathbb{R}, y>0$. Dấu đẳng thức xảy ra khi nào?",
    solution: "Trong bất đẳng thức $e^t\\ge 1+t$, thay $t=x-\\ln y$: $\\frac{e^x}{y}\\ge 1+x-\\ln y \\iff e^x\\ge y+xy-y\\ln y \\iff xy\\le e^x+y(\\ln y-1)$.\nDấu bằng xảy ra khi và chỉ khi $t=0 \\iff x=\\ln y \\iff y=e^x$."
  },
  {
    id: 240,
    partId: 5,
    typeId: 18,
    typeName: "Dạng 18: Bất đẳng thức mũ, logarit và đại số cơ bản",
    difficulty: "kha",
    question: "Chứng minh với $x>0$:\na) $e^x<1+xe^x$;\nb) $e^x-1-x<x^2 e^x$;\nc) $xe^{x/2}<e^x-1$.",
    solution: "a) $f(x)=e^x-1-xe^x \\Rightarrow f'(x)=-xe^x<0 \\Rightarrow f(x)<f(0)=0$.\nb) $g(x)=e^x-1-x-x^2 e^x \\Rightarrow g'(x)=e^x-1-2xe^x-x^2 e^x<-xe^x(1+x)<0$ (theo câu a) $\\Rightarrow g(x)<g(0)=0$.\nc) $h(x)=xe^{x/2}-e^x+1 \\Rightarrow h'(x)=e^{x/2}\\left(1+\\frac{x}{2}-e^{x/2}\\right)<0 \\Rightarrow h(x)<h(0)=0$."
  },
  {
    id: 241,
    partId: 5,
    typeId: 18,
    typeName: "Dạng 18: Bất đẳng thức mũ, logarit và đại số cơ bản",
    difficulty: "kha",
    question: "Chứng minh với $x>0$:\na) $e^x<(1+x)^{1+x}$;\nb) $\\left(\\frac{x+1}{2}\\right)^{x+1}\\le x^x$.",
    solution: "a) Lấy $\\ln$ hai vế, tương đương $x<(1+x)\\ln(1+x)$, đúng vì $f(x)=(1+x)\\ln(1+x)-x$ có $f'(x)=\\ln(1+x)>0$ ($x>0$) $\\Rightarrow f(x)>f(0)=0$.\nb) Lấy $\\ln$ hai vế, xét $f(x)=(x+1)\\ln\\frac{x+1}{2}-x\\ln x$. Ta có $f'(x)=\\ln\\frac{x+1}{2x}=0 \\iff x=1$, đạt cực đại $f(1)=0 \\Rightarrow f(x)\\le 0$."
  },
  {
    id: 242,
    partId: 5,
    typeId: 18,
    typeName: "Dạng 18: Bất đẳng thức mũ, logarit và đại số cơ bản",
    difficulty: "kha",
    question: "Chứng minh:\na) $\\ln x<\\frac{x}{e}$ với mọi $x>0, x\\ne e$;\nb) $\\frac{x\\ln x}{x^2-1}<\\frac{1}{2}$ với mọi $x>0, x\\ne 1$.",
    solution: "a) Xét $f(x)=\\ln x-\\frac{x}{e}$ có $f'(x)=\\frac{e-x}{ex}=0 \\iff x=e$ (cực đại $f(e)=0$) $\\Rightarrow f(x)<0$ ($\\forall x\\ne e$).\nb) Xét $g(x)=2x\\ln x-x^2+1$: $g''(x)=\\frac{2}{x}-2$. Với $x>1$: $g''<0 \\Rightarrow g'<g'(1)=0 \\Rightarrow g<g(1)=0$. Với $0<x<1$: $g''>0 \\Rightarrow g'>0 \\Rightarrow g>0$. Cả hai trường hợp chia cho $2(x^2-1)$ đều cho $\\frac{x\\ln x}{x^2-1}<\\frac{1}{2}$."
  },
  {
    id: 243,
    partId: 5,
    typeId: 18,
    typeName: "Dạng 18: Bất đẳng thức mũ, logarit và đại số cơ bản",
    difficulty: "kha",
    question: "Chứng minh $(e+x)^{e-x}>(e-x)^{e+x}$ với mọi $x\\in(0,e)$.",
    solution: "Lấy $\\ln$ hai vế, xét $f(x)=(e-x)\\ln(e+x)-(e+x)\\ln(e-x)$ trên $(0,e)$.\nTa có $f(0)=0$, $f'(0)=0$ và $f''(x)=\\frac{2x(5e^2-x^2)}{(e^2-x^2)^2}>0$ trên $(0,e)$.\nSuy ra $f'(x)>f'(0)=0 \\Rightarrow f(x)>f(0)=0$."
  },
  {
    id: 244,
    partId: 5,
    typeId: 18,
    typeName: "Dạng 18: Bất đẳng thức mũ, logarit và đại số cơ bản",
    difficulty: "kha",
    question: "Chứng minh $e^{x-1}+\\ln x-2x+1>0$ với mọi $x>1$.",
    solution: "Đặt $f(x)=e^{x-1}+\\ln x-2x+1$. Với $x>1$: $f''(x)=e^{x-1}-\\frac{1}{x^2}>1-1=0 \\Rightarrow f'(x)>f'(1)=0 \\Rightarrow f(x)>f(1)=0$."
  },
  {
    id: 245,
    partId: 5,
    typeId: 18,
    typeName: "Dạng 18: Bất đẳng thức mũ, logarit và đại số cơ bản",
    difficulty: "kha",
    question: "Chứng minh với $x>0$:\na) $\\ln(1+x)<\\frac{x}{\\sqrt{1+x}}$;\nb) $(1-x)^2\\ge x\\ln^2 x$.",
    solution: "a) $f(x)=\\ln(1+x)-\\frac{x}{\\sqrt{1+x}} \\Rightarrow f'(x)=\\frac{2\\sqrt{1+x}-(2+x)}{2(1+x)^{3/2}}<0$ (vì $4(1+x)<(2+x)^2$) $\\Rightarrow f(x)<f(0)=0$.\nb) Với $x=1$ dấu bằng xảy ra. Với $x>1$, thay $x$ bởi $x-1$ trong câu a rồi bình phương hai vế được $\\ln^2 x<\\frac{(x-1)^2}{x}$. Với $0<x<1$, áp dụng kết quả trên cho $\\frac{1}{x}>1$."
  },
  {
    id: 246,
    partId: 5,
    typeId: 18,
    typeName: "Dạng 18: Bất đẳng thức mũ, logarit và đại số cơ bản",
    difficulty: "kha",
    question: "Chứng minh với $a, b, x>0$: $\\ln\\!\\left(1+\\frac{x}{a}\\right)\\ln\\!\\left(1+\\frac{b}{x}\\right)<\\frac{b}{a}$.",
    solution: "Do $\\ln(1+t)<t$ ($t>0$) và $(1+u)^{1/u}<e$ ($u>0$) ta có:\n$$\\left(1+\\frac{b}{x}\\right)^{\\ln(1+x/a)}<\\left(1+\\frac{b}{x}\\right)^{x/a}=\\left[\\left(1+\\frac{b}{x}\\right)^{x/b}\\right]^{b/a}<e^{b/a}.$$\nLấy $\\ln$ hai vế suy ra đpcm."
  },
  {
    id: 247,
    partId: 5,
    typeId: 18,
    typeName: "Dạng 18: Bất đẳng thức mũ, logarit và đại số cơ bản",
    difficulty: "kha",
    question: "Chứng minh $\\ln\\!\\left(1+\\sqrt{1+x^2}\\right)<\\frac{1}{x}+\\ln x$ với mọi $x>0$.",
    solution: "Xét $f(x)=\\ln\\!\\left(\\frac{1+\\sqrt{1+x^2}}{x}\\right)-\\frac{1}{x}$ ($x>0$).\nTa có $f'(x)=\\frac{\\sqrt{1+x^2}-x}{x^2\\sqrt{1+x^2}}>0$ ($\\forall x>0$) và $\\lim_{x\\to+\\infty}f(x)=0 \\Rightarrow f(x)<0$."
  },
  {
    id: 248,
    partId: 5,
    typeId: 18,
    typeName: "Dạng 18: Bất đẳng thức mũ, logarit và đại số cơ bản",
    difficulty: "kha",
    question: "Chứng minh $(x+y)^\\alpha<x^\\alpha+y^\\alpha$ với $0<\\alpha<1$ và $x,y>0$.",
    solution: "Chia hai vế cho $x^\\alpha$ và đặt $t=y/x>0$, cần chứng minh $(1+t)^\\alpha<1+t^\\alpha$.\nXét $f(t)=(1+t)^\\alpha-1-t^\\alpha$ có $f'(t)=\\alpha\\big((1+t)^{\\alpha-1}-t^{\\alpha-1}\\big)<0$ ($\\forall t>0$) $\\Rightarrow f(t)<f(0)=0$."
  },
  {
    id: 249,
    partId: 5,
    typeId: 18,
    typeName: "Dạng 18: Bất đẳng thức mũ, logarit và đại số cơ bản",
    difficulty: "kha",
    question: "Dùng định lý Lagrange chứng minh $\\left(1+\\frac{x}{p}\\right)^p<\\left(1+\\frac{x}{q}\\right)^q$ với $0<p<q$ và $x>0$.",
    solution: "Áp dụng định lý Lagrange cho $\\ln(1+t)$ trên $\\left[0,\\frac{x}{q}\\right]$ và $\\left[\\frac{x}{q},\\frac{x}{p}\\right]$ (có $0<c_1<\\frac{x}{q}<c_2<\\frac{x}{p}$):\n$$\\frac{\\ln(1+x/q)}{x/q}=\\frac{1}{1+c_1}>\\frac{1}{1+c_2}=\\frac{\\ln(1+x/p)-\\ln(1+x/q)}{x/p-x/q} \\Rightarrow q\\ln\\!\\left(1+\\frac{x}{q}\\right)>p\\ln\\!\\left(1+\\frac{x}{p}\\right).$$"
  },
  {
    id: 250,
    partId: 5,
    typeId: 18,
    typeName: "Dạng 18: Bất đẳng thức mũ, logarit và đại số cơ bản",
    difficulty: "kha",
    question: "Cho các số không âm $a_1,\\dots,a_n$. Chứng minh:\na) $\\frac{1}{n}\\sum_{k=1}^{n}a_k e^{-a_k}\\le\\frac{1}{e}$;\nb) $\\frac{1}{n}\\sum_{k=1}^{n}a_k^2 e^{-a_k}\\le\\frac{4}{e^2}$;\nc) $\\prod_{k=1}^{n}a_k\\le\\left(\\frac{3}{e}\\right)^n\\exp\\!\\left(\\frac{1}{3}\\sum_{k=1}^{n}a_k\\right)$.",
    solution: "Tìm GTLN của từng hàm trên $[0,+\\infty)$:\na) $\\max(xe^{-x})=\\frac{1}{e}$ (tại $x=1$), cộng $n$ bất đẳng thức suy ra đpcm.\nb) $\\max(x^2 e^{-x})=\\frac{4}{e^2}$ (tại $x=2$), cộng $n$ bất đẳng thức suy ra đpcm.\nc) Nếu có $a_k=0$ thì hiển nhiên; nếu mọi $a_k>0$, lấy $\\ln$ hai vế rồi dùng $\\max\\left(\\ln x-\\frac{x}{3}\\right)=\\ln 3-1$ (tại $x=3$)."
  },

  /* ---------- Dạng 19: Câu 251 – Câu 262 (Khá – Khó) ---------- */
  {
    id: 251,
    partId: 5,
    typeId: 19,
    typeName: "Dạng 19: Bất đẳng thức lượng giác và hàm hyperbolic",
    difficulty: "kha",
    question: "Chứng minh $\\sin x\\le x$ với mọi $x\\ge 0$ và $\\cos x\\le 1-\\frac{x^2}{2}+\\frac{x^4}{24}$ với mọi $x\\in\\left[0,\\frac{\\pi}{2}\\right]$.",
    solution: "• $f(x)=x-\\sin x \\Rightarrow f'(x)=1-\\cos x\\ge 0 \\Rightarrow \\sin x\\le x$ ($x\\ge 0$).\n• Khai triển Taylor của $\\cos x$ tại $0$ đến cấp $4$ với phần dư Lagrange là $-\\frac{\\sin c}{5!}x^5\\le 0$ trên $\\left[0,\\frac{\\pi}{2}\\right]$ suy ra $\\cos x\\le 1-\\frac{x^2}{2}+\\frac{x^4}{24}$."
  },
  {
    id: 252,
    partId: 5,
    typeId: 19,
    typeName: "Dạng 19: Bất đẳng thức lượng giác và hàm hyperbolic",
    difficulty: "kha",
    question: "Dùng định lý Cauchy chứng minh:\na) $1-\\frac{x^2}{2!}<\\cos x$ ($x\\ne 0$);\nb) $x-\\frac{x^3}{3!}<\\sin x$ ($x>0$);\nc) $\\cos x<1-\\frac{x^2}{2!}+\\frac{x^4}{4!}$ ($x\\ne 0$);\nd) $\\sin x<x-\\frac{x^3}{3!}+\\frac{x^5}{5!}$ ($x>0$).",
    solution: "Áp dụng liên tiếp định lý Cauchy trên $[0,x]$ (với hàm chẵn ở a, c chỉ cần xét $x>0$):\na) $\\frac{1-\\cos x}{x^2/2}=\\frac{\\sin c}{c}<1$.\nb) $\\frac{x-\\sin x}{x^3/6}=\\frac{1-\\cos c}{c^2/2}<1$ (theo câu a).\nc, d) Tiếp tục áp dụng Cauchy đưa lần lượt về câu b và câu c."
  },
  {
    id: 253,
    partId: 5,
    typeId: 19,
    typeName: "Dạng 19: Bất đẳng thức lượng giác và hàm hyperbolic",
    difficulty: "kha",
    question: "Chứng minh $\\left(x+\\frac{1}{x}\\right)\\arctan x>1$ với mọi $x>0$.",
    solution: "Bất đẳng thức tương đương $f(x)=(x^2+1)\\arctan x-x>0$.\nTa có $f'(x)=2x\\arctan x>0$ ($\\forall x>0$) $\\Rightarrow f(x)>f(0)=0$."
  },
  {
    id: 254,
    partId: 5,
    typeId: 19,
    typeName: "Dạng 19: Bất đẳng thức lượng giác và hàm hyperbolic",
    difficulty: "kho",
    question: "Chứng minh $2\\tan x-\\sinh x>0$ với mọi $x\\in\\left(0,\\frac{\\pi}{2}\\right)$.",
    solution: "Dùng công thức Taylor phần dư Lagrange trên $\\left(0,\\frac{\\pi}{2}\\right)$:\n• $2\\tan x>2x+\\frac{2}{3}x^3$;\n• $\\sinh x=x+\\frac{x^3}{6}+\\frac{\\sinh c}{24}x^4<x+\\frac{x^3}{6}+\\frac{e^{\\pi/2}}{48}x^4<x+\\frac{x^3}{6}+\\frac{x^4}{6}<2x+\\frac{2}{3}x^3$ (vì $e^{\\pi/2}<8$ và $x<\\frac{\\pi}{2}<2$)."
  },
  {
    id: 255,
    partId: 5,
    typeId: 19,
    typeName: "Dạng 19: Bất đẳng thức lượng giác và hàm hyperbolic",
    difficulty: "kha",
    question: "Chứng minh với $x\\in\\left(0,\\frac{\\pi}{2}\\right)$:\na) $\\frac{1}{2}\\tan x+\\frac{2}{3}\\sin x>x$;\nb) $\\cos x<\\frac{\\sin^2 x}{x^2}$.",
    solution: "a) $f(x)=\\frac{1}{2}\\tan x+\\frac{2}{3}\\sin x-x$ có $f'(x)=\\frac{2(1-\\cos x)^2(\\cos x+1/2)}{3\\cos^2 x}>0$ trên $(0,\\frac{\\pi}{2}) \\Rightarrow f(x)>f(0)=0$.\nb) Xét $g(x)=\\frac{\\sin x}{\\sqrt{\\cos x}}-x$ có $g'(x)=\\frac{1+\\cos^2 x-2\\cos^{3/2}x}{2\\cos^{3/2}x}>0$ (theo AM-GM: $1+\\cos^2 x>2\\cos x>2\\cos^{3/2}x$) $\\Rightarrow g(x)>0$."
  },
  {
    id: 256,
    partId: 5,
    typeId: 19,
    typeName: "Dạng 19: Bất đẳng thức lượng giác và hàm hyperbolic",
    difficulty: "kha",
    question: "Chứng minh $x(2+\\cos x)>3\\sin x$ với mọi $x>0$.",
    solution: "Xét $f(x)=x-\\frac{3\\sin x}{2+\\cos x}$ có $f'(x)=\\frac{(1-\\cos x)^2}{(2+\\cos x)^2}\\ge 0$ (chỉ bằng $0$ tại các điểm rời rạc $x=2k\\pi$) $\\Rightarrow f(x)>f(0)=0$ với mọi $x>0$."
  },
  {
    id: 257,
    partId: 5,
    typeId: 19,
    typeName: "Dạng 19: Bất đẳng thức lượng giác và hàm hyperbolic",
    difficulty: "kha",
    question: "Chứng minh $\\ln(1+\\cos x)<\\ln 2-\\frac{x^2}{4}$ với mọi $x\\in(0,\\pi)$.",
    solution: "Khai triển Taylor tại $0$ đến cấp $2$ với phần dư Lagrange ($c\\in(0,x)\\subset(0,\\pi)$):\n$$\\ln(1+\\cos x)=\\ln 2-\\frac{x^2}{4}-\\frac{\\sin c}{(1+\\cos c)^2}\\cdot\\frac{x^3}{6}<\\ln 2-\\frac{x^2}{4}.$$"
  },
  {
    id: 258,
    partId: 5,
    typeId: 19,
    typeName: "Dạng 19: Bất đẳng thức lượng giác và hàm hyperbolic",
    difficulty: "kho",
    question: "Chứng minh với $x\\in\\left[0,\\frac{\\pi}{2}\\right]$:\na) $\\sin x\\ge\\frac{2}{\\pi}x$;\nb) $\\sin x\\ge\\frac{2}{\\pi}x+\\frac{x}{\\pi^3}(\\pi^2-4x^2)$.",
    solution: "a) Hàm $f(x)=\\frac{\\sin x}{x}$ nghịch biến trên $(0,\\frac{\\pi}{2}] \\Rightarrow \\frac{\\sin x}{x}\\ge f\\!\\left(\\frac{\\pi}{2}\\right)=\\frac{2}{\\pi}$.\nb) Đặt $g(x)=\\sin x-\\frac{3}{\\pi}x+\\frac{4}{\\pi^3}x^3$, chứng minh $g$ lõm trên $[0,\\frac{\\pi}{4}]$ (với $g(0)=0, g(\\frac{\\pi}{4})>0$ nên $g\\ge 0$) và $g'\\le 0$ trên $[\\frac{\\pi}{4},\\frac{\\pi}{2}]$ (với $g(\\frac{\\pi}{2})=0 \\Rightarrow g\\ge 0$)."
  },
  {
    id: 259,
    partId: 5,
    typeId: 19,
    typeName: "Dạng 19: Bất đẳng thức lượng giác và hàm hyperbolic",
    difficulty: "kho",
    question: "Chứng minh với $x\\in(0,1)$: $\\pi x(1-x)<\\sin(\\pi x)\\le 4x(1-x)$.",
    solution: "Do tính đối xứng qua $x=\\frac{1}{2}$, chỉ cần xét $x\\in(0,\\frac{1}{2}]$.\n• Vế trái: $\\sin(\\pi x)>\\pi x-\\frac{\\pi^3 x^3}{6}>\\pi x(1-x)$ (do $\\frac{\\pi^2}{6}x^2<x$ với $x\\le\\frac{1}{2}$).\n• Vế phải: khảo sát $f(x)=4x(1-x)-\\sin(\\pi x)$ trên $[0,\\frac{1}{2}]$, xét $f''(x)=-8+\\pi^2\\sin(\\pi x)$ đổi dấu đúng 1 lần suy ra $f(x)\\ge 0$."
  },
  {
    id: 260,
    partId: 5,
    typeId: 19,
    typeName: "Dạng 19: Bất đẳng thức lượng giác và hàm hyperbolic",
    difficulty: "kho",
    question: "Chứng minh:\na) $\\sin(\\tan x)\\ge x$ với $x\\in\\left[0,\\frac{\\pi}{4}\\right]$;\nb) $\\tan(\\sin x)\\ge x$ với $x\\in\\left[0,\\frac{\\pi}{3}\\right]$.",
    solution: "a) $f(x)=\\sin(\\tan x)-x \\Rightarrow f'(x)\\ge 0 \\iff \\cos(\\tan x)\\ge\\cos^2 x$. Do $\\cos(\\tan x)\\ge 1-\\frac{1}{2}\\tan^2 x\\ge\\cos^2 x$ trên $[0,\\frac{\\pi}{4}]$ (vì $2\\cos^4 x-3\\cos^2 x+1\\ge 0$), suy ra đpcm.\nb) Tương tự, $f'(x)\\ge 0 \\iff 2\\cos x\\ge 1+\\cos(2\\sin x)$, đúng vì $1+\\cos(2\\sin x)\\le 2-2\\sin^2 x+\\frac{2}{3}\\sin^4 x\\le 2\\cos x$ trên $[0,\\frac{\\pi}{3}]$."
  },
  {
    id: 261,
    partId: 5,
    typeId: 19,
    typeName: "Dạng 19: Bất đẳng thức lượng giác và hàm hyperbolic",
    difficulty: "kho",
    question: "Chứng minh $\\frac{1}{\\sin^2 x}\\le\\frac{1}{x^2}+1-\\frac{4}{\\pi^2}$ với mọi $x\\in\\left(0,\\frac{\\pi}{2}\\right]$.",
    solution: "Xét $f(x)=\\frac{1}{\\sin^2 x}-\\frac{1}{x^2}$ trên $(0,\\frac{\\pi}{2}]$. Ta có $f'(x)>0 \\iff \\frac{\\sin x}{\\sqrt[3]{\\cos x}}>x$ (đúng vì $g(x)=\\frac{\\sin x}{\\sqrt[3]{\\cos x}}-x$ có $g(0)=g'(0)=0$ và $g''(x)>0$).\nSuy ra $f(x)\\le f\\!\\left(\\frac{\\pi}{2}\\right)=1-\\frac{4}{\\pi^2}$."
  },
  {
    id: 262,
    partId: 5,
    typeId: 19,
    typeName: "Dạng 19: Bất đẳng thức lượng giác và hàm hyperbolic",
    difficulty: "kha",
    question: "Chứng minh với $x>0$: $\\frac{\\sinh x}{\\sqrt{\\sinh^2 x+\\cosh^2 x}}<\\tanh x<x<\\sinh x<\\frac{1}{2}\\sinh 2x$.",
    solution: "Bất đẳng thức đầu tương đương $\\sqrt{\\sinh^2 x+\\cosh^2 x}>\\cosh x$ (hiển nhiên với $x>0$).\nCác bất đẳng thức sau lần lượt chứng minh bằng đạo hàm bậc nhất của $x-\\tanh x$, $\\sinh x-x$ và $\\frac{1}{2}\\sinh 2x-\\sinh x=\\sinh x(\\cosh x-1)>0$."
  },

  /* ---------- Dạng 20: Câu 263 – Câu 275 (Khó) ---------- */
  {
    id: 263,
    partId: 5,
    typeId: 20,
    typeName: "Dạng 20: Bất đẳng thức bằng công thức Taylor phần dư Lagrange",
    difficulty: "kha",
    question: "Chứng minh bất đẳng thức Bernoulli: với $x>-1, x\\ne 0$, ta có $(1+x)^\\alpha>1+\\alpha x$ khi $\\alpha>1$ hoặc $\\alpha<0$, và $(1+x)^\\alpha<1+\\alpha x$ khi $0<\\alpha<1$.",
    solution: "Khai triển Taylor cấp 1 phần dư Lagrange ($\\theta\\in(0,1)$):\n$$(1+x)^\\alpha=1+\\alpha x+\\frac{\\alpha(\\alpha-1)}{2}(1+\\theta x)^{\\alpha-2}x^2.$$\nXét dấu tích $\\alpha(\\alpha-1)$ (dương khi $\\alpha>1$ hoặc $\\alpha<0$; âm khi $0<\\alpha<1$) suy ra đpcm."
  },
  {
    id: 264,
    partId: 5,
    typeId: 20,
    typeName: "Dạng 20: Bất đẳng thức bằng công thức Taylor phần dư Lagrange",
    difficulty: "kha",
    question: "Chứng minh với mọi $x>0$ và $n\\in\\mathbb{N}$: $e^x>\\sum_{k=0}^{n}\\frac{x^k}{k!}$.",
    solution: "Khai triển Taylor đến cấp $n$ với phần dư Lagrange ($\\theta\\in(0,1)$):\n$$e^x=\\sum_{k=0}^{n}\\frac{x^k}{k!}+\\frac{e^{\\theta x}}{(n+1)!}x^{n+1}>\\sum_{k=0}^{n}\\frac{x^k}{k!}.$$"
  },
  {
    id: 265,
    partId: 5,
    typeId: 20,
    typeName: "Dạng 20: Bất đẳng thức bằng công thức Taylor phần dư Lagrange",
    difficulty: "kha",
    question: "Chứng minh với mọi $x>0$: $x-\\frac{x^2}{2}+\\frac{x^3}{3}-\\frac{x^4}{4}<\\ln(1+x)<x-\\frac{x^2}{2}+\\frac{x^3}{3}$.",
    solution: "Khai triển Taylor của $\\ln(1+x)$ tại $0$ đến cấp $3$ (phần dư Lagrange âm: $-\\frac{x^4}{4(1+\\theta_1 x)^4}<0$) và đến cấp $4$ (phần dư Lagrange dương: $+\\frac{x^5}{5(1+\\theta_2 x)^5}>0$)."
  },
  {
    id: 266,
    partId: 5,
    typeId: 20,
    typeName: "Dạng 20: Bất đẳng thức bằng công thức Taylor phần dư Lagrange",
    difficulty: "kha",
    question: "Chứng minh với mọi $x>0$: $1+\\frac{1}{2}x-\\frac{1}{8}x^2<\\sqrt{1+x}<1+\\frac{1}{2}x-\\frac{1}{8}x^2+\\frac{1}{16}x^3$.",
    solution: "Khai triển Taylor của $\\sqrt{1+x}$ tại $0$ đến cấp $2$ (phần dư cấp $3$ dương: $+\\frac{x^3}{16(1+\\theta_1 x)^{5/2}}>0$) và đến cấp $3$ (phần dư cấp $4$ âm: $-\\frac{5x^4}{128(1+\\theta_2 x)^{7/2}}<0$)."
  },
  {
    id: 267,
    partId: 5,
    typeId: 20,
    typeName: "Dạng 20: Bất đẳng thức bằng công thức Taylor phần dư Lagrange",
    difficulty: "kha",
    question: "Chứng minh với mọi $x>0$: $x+\\frac{x^2}{2}-\\frac{x^3}{6}<(x+1)\\ln(1+x)<x+\\frac{x^2}{2}$.",
    solution: "Khai triển Taylor của $f(x)=(1+x)\\ln(1+x)$ tại $0$ đến cấp $2$ (phần dư cấp $3$ âm: $-\\frac{x^3}{6(1+\\theta_1 x)^2}<0$) và đến cấp $3$ (phần dư cấp $4$ dương: $+\\frac{x^4}{12(1+\\theta_2 x)^3}>0$)."
  },
  {
    id: 268,
    partId: 5,
    typeId: 20,
    typeName: "Dạng 20: Bất đẳng thức bằng công thức Taylor phần dư Lagrange",
    difficulty: "kho",
    question: "Chứng minh với mọi $x>0$ và $n\\in\\mathbb{N}^*$: $e^x-\\sum_{k=0}^{n}\\frac{x^k}{k!}<\\frac{x}{n}(e^x-1)$.",
    solution: "Đặt $f(x)=e^x-\\sum_{k=0}^{n}\\frac{x^k}{k!}-\\frac{x}{n}(e^x-1)$.\nĐạo hàm $n$ lần ta có $f^{(n)}(x)=-\\frac{x}{n}e^x<0$ ($x>0$) và $f^{(j)}(0)\\le 0$ ($j=0,1,\\dots,n-1$). Truy ngược từ $f^{(n)}$ về $f$ suy ra $f(x)<0$."
  },
  {
    id: 269,
    partId: 5,
    typeId: 20,
    typeName: "Dạng 20: Bất đẳng thức bằng công thức Taylor phần dư Lagrange",
    difficulty: "kho",
    question: "Cho $\\alpha\\in(0,1)$ và $x\\in[-1,1]$. Chứng minh $(1+x)^\\alpha\\le 1+\\alpha x-\\frac{\\alpha(1-\\alpha)}{8}x^2$.",
    solution: "Xét $f(x)=(1+x)^\\alpha-1-\\alpha x-\\frac{\\alpha(\\alpha-1)}{8}x^2$ trên $[-1,1]$.\nTa có $f(0)=f'(0)=0$ và $f''(x)=\\alpha(\\alpha-1)\\left[(1+x)^{\\alpha-2}-\\frac{1}{4}\\right]<0$ trên $(-1,1)$ (do $1+x<2$ nên $(1+x)^{\\alpha-2}>2^{-2}=\\frac{1}{4}$). Do đó $f$ đạt cực đại tại $0 \\Rightarrow f(x)\\le 0$."
  },
  {
    id: 270,
    partId: 5,
    typeId: 20,
    typeName: "Dạng 20: Bất đẳng thức bằng công thức Taylor phần dư Lagrange",
    difficulty: "kho",
    question: "Tổng quát hóa Câu 269: cho $B\\ge 0$ và $x\\in[-1,B]$. Chứng minh $(1+x)^\\alpha\\le 1+\\alpha x-\\frac{\\alpha(1-\\alpha)}{2(1+B)^2}x^2$ khi $0<\\alpha<1$, và đổi chiều khi $1<\\alpha<2$.",
    solution: "Tương tự Câu 269, xét hàm chặt hơn $f(x)=(1+x)^\\alpha-1-\\alpha x-\\frac{\\alpha(\\alpha-1)}{2}(1+B)^{\\alpha-2}x^2$ trên $[-1,B]$.\nVì $(1+B)^{\\alpha-2}\\ge (1+B)^{-2}$ (với $B\\ge 0$ và $\\alpha>0$), bất đẳng thức chặt với $(1+B)^{\\alpha-2}$ suy ngay ra bất đẳng thức đề bài cho cả hai trường hợp $0<\\alpha<1$ và $1<\\alpha<2$."
  },
  {
    id: 271,
    partId: 5,
    typeId: 20,
    typeName: "Dạng 20: Bất đẳng thức bằng công thức Taylor phần dư Lagrange",
    difficulty: "kho",
    question: "Giả sử $f$ khả vi cấp hai trên $[0,1]$, $f(0)=f(1)=0$ và $|f''(x)|\\le A$ trên $(0,1)$. Chứng minh $|f'(x)|\\le\\frac{A}{2}$ với mọi $x\\in[0,1]$.",
    solution: "Khai triển Taylor tại $x\\in(0,1)$ cho $f(0)=0$ và $f(1)=0$, rồi trừ vế theo vế:\n$$f'(x)=\\frac{1}{2}\\big(f''(c_1)x^2-f''(c_2)(1-x)^2\\big) \\Rightarrow |f'(x)|\\le\\frac{A}{2}\\big(x^2+(1-x)^2\\big)\\le\\frac{A}{2}.$$"
  },
  {
    id: 272,
    partId: 5,
    typeId: 20,
    typeName: "Dạng 20: Bất đẳng thức bằng công thức Taylor phần dư Lagrange",
    difficulty: "kho",
    question: "Cho $f$ khả vi trên $[a,b]$ thỏa $f'(a)=f'(b)=0$ và tồn tại $f''$ trên $(a,b)$. Chứng minh tồn tại $c\\in(a,b)$ sao cho $|f''(c)|\\ge\\frac{4}{(b-a)^2}|f(b)-f(a)|$.",
    solution: "Khai triển Taylor tại $a$ và $b$ cho $f\\!\\left(\\frac{a+b}{2}\\right)$ (nhớ $f'(a)=f'(b)=0$), rồi trừ vế theo vế:\n$$|f(b)-f(a)|=\\frac{(b-a)^2}{8}|f''(x_2)-f''(x_1)|\\le\\frac{(b-a)^2}{4}\\max\\{|f''(x_1)|,|f''(x_2)|\\}.$$\nChọn $c\\in\\{x_1,x_2\\}$ đạt max suy ra đpcm."
  },
  {
    id: 273,
    partId: 5,
    typeId: 20,
    typeName: "Dạng 20: Bất đẳng thức bằng công thức Taylor phần dư Lagrange",
    difficulty: "kho",
    question: "Giả sử $f:[-1,1]\\to\\mathbb{R}$ khả vi cấp ba thỏa $f(-1)=f(0)=0$, $f(1)=1$ và $f'(0)=0$. Chứng minh tồn tại $c\\in(-1,1)$ sao cho $f'''(c)\\ge 3$.",
    solution: "Khai triển Taylor tại $0$ cho $f(1)=1$ và $f(-1)=0$ đến cấp $3$ (có $f(0)=f'(0)=0$), rồi trừ vế theo vế để triệt tiêu $f''(0)$:\n$$1=\\frac{f'''(x_1)+f'''(x_2)}{6} \\Rightarrow f'''(x_1)+f'''(x_2)=6 \\Rightarrow \\max\\{f'''(x_1),f'''(x_2)\\}\\ge 3.$$"
  },
  {
    id: 274,
    partId: 5,
    typeId: 20,
    typeName: "Dạng 20: Bất đẳng thức bằng công thức Taylor phần dư Lagrange",
    difficulty: "kho",
    question: "Cho $f:[-c,c]\\to\\mathbb{R}$ khả vi cấp hai, đặt $M_k=\\sup_{x\\in[-c,c]}|f^{(k)}(x)|$. Chứng minh $|f'(x)|\\le\\frac{M_0}{c}+(x^2+c^2)\\frac{M_2}{2c}$ và suy ra $M_1\\le 2\\sqrt{M_0 M_2}$ khi $c\\ge\\sqrt{M_0/M_2}$.",
    solution: "Khai triển Taylor tại $x$ cho $f(c)$ và $f(-c)$ rồi trừ nhau để rút $f'(x)$ ta được bất đẳng thức đầu.\nĐể chứng minh $M_1\\le 2\\sqrt{M_0 M_2}$ khi $c\\ge\\sqrt{M_0/M_2}$, với mọi $x\\in[-c,c]$ chọn $x\\pm h\\in[-c,c]$ với $h=2\\sqrt{M_0/M_2}$ (hoặc đặt $h=\\sqrt{M_0/M_2}$ trên đoạn con) dùng $f'(x)=\\frac{f(x\\pm h)-f(x)}{\\pm h}\\mp\\frac{h}{2}f''(\\xi)$ suy ra $|f'(x)|\\le\\frac{2M_0}{h}+\\frac{M_2 h}{2}=2\\sqrt{M_0 M_2}$."
  },
  {
    id: 275,
    partId: 5,
    typeId: 20,
    typeName: "Dạng 20: Bất đẳng thức bằng công thức Taylor phần dư Lagrange",
    difficulty: "kho",
    question: "(Bất đẳng thức Landau) Cho $f$ khả vi cấp hai trên $\\mathbb{R}$ với $M_k=\\sup_{x\\in\\mathbb{R}}|f^{(k)}(x)|<\\infty$ ($k=0,1,2$). Chứng minh $M_1\\le\\sqrt{2M_0 M_2}$.",
    solution: "Khai triển Taylor tại $x$ cho $f(x+h)$ và $f(x-h)$ ($h>0$) rồi trừ vế theo vế:\n$$|f'(x)|\\le\\frac{M_0}{h}+\\frac{M_2}{2}h.$$\nChọn tối ưu $h=\\sqrt{\\frac{2M_0}{M_2}}$ (khi $M_2>0$) ta được $|f'(x)|\\le\\sqrt{2M_0 M_2}$ với mọi $x\\in\\mathbb{R}$."
  },

  /* ---------- Dạng 21: Câu 276 – Câu 285 (Rất khó) ---------- */
  {
    id: 276,
    partId: 5,
    typeId: 21,
    typeName: "Dạng 21: Các bất đẳng thức tổng hợp và nâng cao",
    difficulty: "rat-kho",
    question: "Cho $x,y>0$. Chứng minh $x^y+y^x>1$.",
    solution: "Nếu $x\\ge 1$ hoặc $y\\ge 1$ thì hiển nhiên. Chỉ cần xét $x,y\\in(0,1)$ và không mất tổng quát giả sử $y\\le x$, đặt $y=tx$ ($0<t\\le 1$).\nDo $x^x\\ge e^{-1/e}=a$ và $t^x\\ge t$ ta có:\n$$x^y+y^x=(x^x)^t+t^x x^x\\ge a^t+ta=F(t)>F(0)=1$$\n(vì $F'(t)=a^t\\ln a+a\\ge a(\\ln a+1)=a(1-1/e)>0$ nên $F$ đồng biến trên $[0,1]$)."
  },
  {
    id: 277,
    partId: 5,
    typeId: 21,
    typeName: "Dạng 21: Các bất đẳng thức tổng hợp và nâng cao",
    difficulty: "rat-kho",
    question: "Cho $n\\ge 2$ nguyên dương và $0<x<\\frac{n}{n+1}$. Chứng minh $(1-2x^n+x^{n+1})^n<(1-x^n)^{n+1}$.",
    solution: "Viết lại bất đẳng thức thành $\\frac{1-x^n}{1-x}<\\frac{1-(1-x^n)}{1-\\sqrt[n]{1-x^n}}$.\nVì hàm $t\\mapsto\\frac{1-t^n}{1-t}=1+t+\\cdots+t^{n-1}$ tăng ngặt trên $(0,1)$, bất đẳng thức tương đương $x<\\sqrt[n]{1-x^n}\\iff x<\\frac{1}{\\sqrt[n]{2}}$, đúng vì $x<\\frac{n}{n+1}<\\frac{1}{\\sqrt[n]{2}}$ (do $(1+1/n)^n>2$)."
  },
  {
    id: 278,
    partId: 5,
    typeId: 21,
    typeName: "Dạng 21: Các bất đẳng thức tổng hợp và nâng cao",
    difficulty: "rat-kho",
    question: "Cho $f(x)=x-\\frac{x^3}{6}+\\frac{x^4}{24}\\sin\\frac{1}{x}$ ($x>0$). Chứng minh với $y,z>0$ thỏa $y+z<1$ thì $f(y+z)<f(y)+f(z)$.",
    solution: "Xét $g(x)=\\frac{f(x)}{x}=1-\\frac{x^2}{6}+\\frac{x^3}{24}\\sin\\frac{1}{x}$ trên $(0,1)$.\nTa có $g'(x)=-\\frac{x}{3}+\\frac{x^2}{8}\\sin\\frac{1}{x}-\\frac{x}{24}\\cos\\frac{1}{x}<x\\left(-\\frac{1}{3}+\\frac{1}{8}+\\frac{1}{24}\\right)<0$ trên $(0,1)$.\nDo đó $g(y+z)<g(y)$ và $g(y+z)<g(z) \\Rightarrow (y+z)g(y+z)<yg(y)+zg(z) \\iff f(y+z)<f(y)+f(z)$."
  },
  {
    id: 279,
    partId: 5,
    typeId: 21,
    typeName: "Dạng 21: Các bất đẳng thức tổng hợp và nâng cao",
    difficulty: "rat-kho",
    question: "Chứng minh bất đẳng thức $\\sum_{k=0}^{n}(k-nx)^2\\binom{n}{k}x^k(1-x)^{n-k}\\le\\frac{n}{4}$ với mọi $x\\in[0,1]$.",
    solution: "Đạo hàm 1 lần và 2 lần khai triển $(x+y)^n=\\sum_{k=0}^{n}\\binom{n}{k}x^k y^{n-k}$ theo $x$ rồi thay $y=1-x$, tính được tổng ở vế trái bằng đúng $nx(1-x)\\le\\frac{n}{4}$ (với mọi $x\\in[0,1]$)."
  },
  {
    id: 280,
    partId: 5,
    typeId: 21,
    typeName: "Dạng 21: Các bất đẳng thức tổng hợp và nâng cao",
    difficulty: "rat-kho",
    question: "Cho $x,y>0$, định nghĩa trung bình mũ $M_p(x,y)=\\left(\\frac{x^p+y^p}{2}\\right)^{1/p}$ ($p\\ne 0$). Chứng minh $\\lim_{p\\to 0}M_p(x,y)=\\sqrt{xy}$ và nếu $x\\ne y, p<q$ thì $M_p(x,y)<M_q(x,y)$.",
    solution: "• Lấy $\\ln M_p$ rồi dùng L'Hôpital khi $p\\to 0$ được $\\frac{1}{2}\\ln(xy) \\Rightarrow \\lim_{p\\to 0}M_p(x,y)=\\sqrt{xy}$.\n• Để chứng minh $M_p$ tăng ngặt theo $p$ khi $x\\ne y$, khảo sát đạo hàm của $F(p)=\\frac{1}{p}\\ln\\frac{x^p+y^p}{2}$ và dùng bất đẳng thức Cauchy-Schwarz (hoặc đạo hàm hàm phụ theo $t=x/y$) chứng minh $F'(p)>0$."
  },
  {
    id: 281,
    partId: 5,
    typeId: 21,
    typeName: "Dạng 21: Các bất đẳng thức tổng hợp và nâng cao",
    difficulty: "rat-kho",
    question: "Cho $\\lambda\\ge 1, x,y>0$ và $n\\in\\mathbb{N}^*$. Chứng minh:\n$$\\sqrt{xy}\\le\\sqrt[n]{\\frac{x^n+y^n+\\lambda((x+y)^n-x^n-y^n)}{2+\\lambda(2^n-2)}}\\le\\frac{x+y}{2}.$$",
    solution: "Xét $f(\\lambda)=\\frac{x^n+y^n+\\lambda((x+y)^n-x^n-y^n)}{2+\\lambda(2^n-2)}$.\nDo $(x+y)^n\\le 2^{n-1}(x^n+y^n)$ nên $f'(\\lambda)\\le 0$ ($f$ giảm theo $\\lambda$). Suy ra:\n$$\\lim_{\\lambda\\to+\\infty}f(\\lambda)\\le f(\\lambda)\\le f(1)=\\left(\\frac{x+y}{2}\\right)^n.$$\nDùng bất đẳng thức AM-GM cho từng cặp số hạng đối xứng trong khai triển $(x+y)^n-x^n-y^n$ ta có $\\lim_{\\lambda\\to+\\infty}f(\\lambda)\\ge(\\sqrt{xy})^n$."
  },
  {
    id: 282,
    partId: 5,
    typeId: 21,
    typeName: "Dạng 21: Các bất đẳng thức tổng hợp và nâng cao",
    difficulty: "rat-kho",
    question: "Cho $a_k,b_k>0$ ($k=1,\\dots,n$). Chứng minh $\\prod_{k=1}^{n}(xa_k+(1-x)b_k)\\le\\max\\left\\{\\prod_{k=1}^{n}a_k,\\prod_{k=1}^{n}b_k\\right\\}$ đúng với mọi $x\\in[0,1]$ khi và chỉ khi $\\left(\\sum_{k=1}^{n}\\frac{a_k-b_k}{a_k}\\right)\\left(\\sum_{k=1}^{n}\\frac{a_k-b_k}{b_k}\\right)\\ge 0$.",
    solution: "Đặt $g(x)=\\sum_{k=1}^{n}\\ln(xa_k+(1-x)b_k)$ trên $[0,1]$.\nTa có $g''(x)=-\\sum_{k=1}^{n}\\frac{(a_k-b_k)^2}{(xa_k+(1-x)b_k)^2}\\le 0$ (hàm lõm) nên $g$ đạt GTLN trên $[0,1]$ tại đầu mút $0$ hoặc $1$ khi và chỉ khi $g'(0)$ và $g'(1)$ cùng dấu (hoặc có một giá trị bằng $0$), tức $g'(0)g'(1)\\ge 0$, chính là điều kiện đề bài."
  },
  {
    id: 283,
    partId: 5,
    typeId: 21,
    typeName: "Dạng 21: Các bất đẳng thức tổng hợp và nâng cao",
    difficulty: "rat-kho",
    question: "Cho $f\\in C^\\infty(-1,1)$, khoảng $J\\subset(-1,1)$ độ dài $\\lambda$ được chia thành $3$ khoảng liên tiếp $J_1, J_2, J_3$ độ dài $\\lambda_1, \\lambda_2, \\lambda_3$. Đặt $m_k(J)=\\inf_{x\\in J}|f^{(k)}(x)|$. Chứng minh:\n$$m_k(J)\\le\\frac{1}{\\lambda_2}\\big(m_{k-1}(J_1)+m_{k-1}(J_3)\\big).$$",
    solution: "Với mọi $x_1\\in J_1, x_3\\in J_3$, theo định lý Lagrange tồn tại $\\zeta\\in(x_1,x_3)\\subset J$ sao cho:\n$$m_k(J)\\le |f^{(k)}(\\zeta)|=\\frac{|f^{(k-1)}(x_3)-f^{(k-1)}(x_1)|}{x_3-x_1}\\le\\frac{|f^{(k-1)}(x_3)|+|f^{(k-1)}(x_1)|}{\\lambda_2}.$$\nLấy cận dưới đúng (infimum) theo $x_1\\in J_1$ và $x_3\\in J_3$ suy ra đpcm."
  },
  {
    id: 284,
    partId: 5,
    typeId: 21,
    typeName: "Dạng 21: Các bất đẳng thức tổng hợp và nâng cao",
    difficulty: "rat-kho",
    question: "Cho $f\\in C^\\infty(-1,1)$ thỏa $|f(x)|\\le 1$ trên $(-1,1)$. Với mọi khoảng $J\\subset(-1,1)$ độ dài $\\lambda$, đặt $m_k(J)=\\inf_{x\\in J}|f^{(k)}(x)|$. Chứng minh $m_k(J)\\le\\frac{2^{\\frac{k(k+1)}{2}}k^k}{\\lambda^k}$ với mọi $k\\in\\mathbb{N}^*$.",
    solution: "Chứng minh bằng quy nạp theo $k$: với $k=1$ chia $J$ theo Câu 283 với $\\lambda_2\\to\\lambda$ được $m_1(J)\\le\\frac{2}{\\lambda}$.\nBước quy nạp từ $k-1$ lên $k$: áp dụng Câu 283 với phép chia $\\lambda_1=\\lambda_3=\\frac{(k-1)\\lambda}{2k}$ và $\\lambda_2=\\frac{\\lambda}{k}$ (tương ứng $\\lambda_1=\\lambda_3=\\frac{k\\lambda}{2(k+1)}, \\lambda_2=\\frac{\\lambda}{k+1}$ khi đi từ $k$ lên $k+1$) suy ra đpcm."
  },
  {
    id: 285,
    partId: 5,
    typeId: 21,
    typeName: "Dạng 21: Các bất đẳng thức tổng hợp và nâng cao",
    difficulty: "rat-kho",
    question: "Cho $f:\\mathbb{R}\\to\\mathbb{R}$ khả vi cấp $2n+1$. Chứng minh với mọi $x\\in\\mathbb{R}$ tồn tại $\\theta\\in(0,1)$ sao cho:\n$$f(x)=f(0)+\\sum_{k=1}^{n}\\frac{2}{(2k-1)!}f^{(2k-1)}\\!\\left(\\frac{x}{2}\\right)\\left(\\frac{x}{2}\\right)^{2k-1}+\\frac{2}{(2n+1)!}f^{(2n+1)}(\\theta x)\\left(\\frac{x}{2}\\right)^{2n+1}.$$",
    solution: "Khai triển Taylor tại $\\frac{x}{2}$ cho $f(x)=f\\!\\left(\\frac{x}{2}+\\frac{x}{2}\\right)$ và $f(0)=f\\!\\left(\\frac{x}{2}-\\frac{x}{2}\\right)$ đến cấp $2n+1$ với phần dư Lagrange.\nTrừ vế theo vế để triệt tiêu toàn bộ đạo hàm cấp chẵn, rồi dùng định lý Darboux (tính chất giá trị trung gian của đạo hàm $f^{(2n+1)}$) để gộp hai phần dư $\\frac{1}{2}\\big(f^{(2n+1)}(c_1)+f^{(2n+1)}(c_2)\\big)$ thành một giá trị $f^{(2n+1)}(\\theta x)$ với $\\theta\\in(0,1)$."
  }
);
