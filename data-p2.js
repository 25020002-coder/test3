/* Tập 2/5: Khai triển Taylor - Maclaurin, Quy tắc L'Hôpital & Giới hạn đạo hàm (Câu 61 – Câu 120) */
window.GT1_DATA = window.GT1_DATA || { parts: [], questions: [] };

window.GT1_DATA.parts.push({
  partId: 2,
  title: "Tập 2/5: Khai triển Taylor - Maclaurin, Quy tắc L'Hôpital & Giới hạn đạo hàm",
  theoryHtml:
    "<h3>1.1 Công thức Taylor và các dạng phần dư</h3>" +
    "<p>Cho hàm số $f(x)$ có đạo hàm đến cấp $n+1$ trong khoảng chứa $x_0$. Khi đó:</p>" +
    "<p>$$f(x)=f(x_0)+\\frac{f'(x_0)}{1!}(x-x_0)+\\frac{f''(x_0)}{2!}(x-x_0)^2+\\cdots+\\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n+R_n(x).$$</p>" +
    "<ul>" +
    "<li><strong>Phần dư Peano:</strong> $R_n(x)=o\\big((x-x_0)^n\\big)$ khi $x\\to x_0$ (dùng để tính giới hạn, tìm tham số, tính đạo hàm cấp cao tại $x_0$).</li>" +
    "<li><strong>Phần dư Lagrange:</strong> $R_n(x)=\\dfrac{f^{(n+1)}(c)}{(n+1)!}(x-x_0)^{n+1}$ với $c$ nằm giữa $x$ và $x_0$ (dùng để đánh giá sai số, chứng minh bất đẳng thức).</li>" +
    "<li><strong>Phần dư tích phân:</strong> $R_n(x)=\\dfrac{1}{n!}\\displaystyle\\int_{x_0}^{x}f^{(n+1)}(t)(x-t)^n\\,dt$ (khi $f\\in C^{n+1}$).</li>" +
    "</ul>" +
    "<h3>1.2 Bảng khai triển Maclaurin cơ bản ($x_0=0$)</h3>" +
    "<ul class=\"formulas\">" +
    "<li>$(1+x)^\\alpha = 1+\\alpha x+\\dfrac{\\alpha(\\alpha-1)}{2!}x^2+\\cdots+\\dfrac{\\alpha(\\alpha-1)\\cdots(\\alpha-n+1)}{n!}x^n+o(x^n)$</li>" +
    "<li>$\\dfrac{1}{1+x} = 1-x+x^2-\\cdots+(-1)^n x^n+o(x^n)$</li>" +
    "<li>$\\dfrac{1}{1-x} = 1+x+x^2+\\cdots+x^n+o(x^n)$</li>" +
    "<li>$e^x = 1+x+\\dfrac{x^2}{2!}+\\cdots+\\dfrac{x^n}{n!}+o(x^n)$</li>" +
    "<li>$\\sin x = x-\\dfrac{x^3}{3!}+\\dfrac{x^5}{5!}-\\cdots+(-1)^n\\dfrac{x^{2n+1}}{(2n+1)!}+o(x^{2n+1})$</li>" +
    "<li>$\\cos x = 1-\\dfrac{x^2}{2!}+\\dfrac{x^4}{4!}-\\cdots+(-1)^n\\dfrac{x^{2n}}{(2n)!}+o(x^{2n})$</li>" +
    "<li>$\\ln(1+x) = x-\\dfrac{x^2}{2}+\\dfrac{x^3}{3}-\\cdots+(-1)^{n-1}\\dfrac{x^n}{n}+o(x^n)$</li>" +
    "<li>$\\sinh x = x+\\dfrac{x^3}{3!}+\\dfrac{x^5}{5!}+\\cdots+o(x^{2n+1})$</li>" +
    "<li>$\\cosh x = 1+\\dfrac{x^2}{2!}+\\dfrac{x^4}{4!}+\\cdots+o(x^{2n})$</li>" +
    "</ul>" +
    "<p><strong>Chú ý:</strong> Nếu $u(x)\\to 0$ khi $x\\to x_0$, ta được phép thay $x$ bởi $u(x)$ trong bảng trên. Nếu $f(x)=\\sum_{k=0}^{n}a_k x^k+o(x^n)$ thì $f^{(k)}(0)=k!\\,a_k$.</p>" +
    "<h3>1.3 Quy tắc L'Hôpital</h3>" +
    "<p>Nếu $\\lim_{x\\to x_0}\\dfrac{f(x)}{g(x)}$ có dạng vô định $\\dfrac{0}{0}$ hoặc $\\dfrac{\\infty}{\\infty}$, $f,g$ khả vi trong lân cận $x_0$, $g'(x)\\ne 0$ và tồn tại $\\lim_{x\\to x_0}\\dfrac{f'(x)}{g'(x)}=L$ (hữu hạn hoặc $\\pm\\infty$) thì $\\lim_{x\\to x_0}\\dfrac{f(x)}{g(x)}=L$.</p>"
});

window.GT1_DATA.questions.push(
  /* ---------- Dạng 5: Câu 61 – Câu 80 (Trung bình – Khá – Khó) ---------- */
  {
    id: 61,
    partId: 2,
    typeId: 5,
    typeName: "Dạng 5: Khai triển Taylor - Maclaurin",
    difficulty: "trung-binh",
    question: "Khai triển Taylor của hàm số $f(x)=\\frac{1}{x}$ tại $x_0=1$ đến $o((x-1)^2)$.",
    solution: "Đặt $t=x-1$. Ta có:\n$$f(x)=\\frac{1}{1+t}=1-t+t^2+o(t^2)=1-(x-1)+(x-1)^2+o((x-1)^2).$$"
  },
  {
    id: 62,
    partId: 2,
    typeId: 5,
    typeName: "Dạng 5: Khai triển Taylor - Maclaurin",
    difficulty: "trung-binh",
    question: "Khai triển Maclaurin của các hàm số cơ bản $e^x$, $\\sin x$, $\\frac{1}{1+x}$ và $\\ln(1+x)$ đến $o(x^n)$ bằng định nghĩa đạo hàm cấp $n$.",
    solution: "Tính đạo hàm cấp $k$ tại $0$:\n• $(e^x)^{(k)}(0)=1$;\n• $(\\sin x)^{(2m-1)}(0)=(-1)^{m-1}$, $(\\sin x)^{(2m)}(0)=0$;\n• $((1+x)^{-1})^{(k)}(0)=(-1)^k k!$;\n• $(\\ln(1+x))^{(k)}(0)=(-1)^{k-1}(k-1)!$ ($k\\ge 1$).\nThay vào công thức $f(x)=\\sum_{k=0}^n \\frac{f^{(k)}(0)}{k!}x^k+o(x^n)$ ta thu được bảng khai triển Maclaurin cơ bản."
  },
  {
    id: 63,
    partId: 2,
    typeId: 5,
    typeName: "Dạng 5: Khai triển Taylor - Maclaurin",
    difficulty: "trung-binh",
    question: "Khai triển Maclaurin đến $o(x^2)$ hàm số $f(x)=e^x\\ln(1+x)$.",
    solution: "$e^x\\ln(1+x)=(1+x+o(x))\\left(x-\\frac{x^2}{2}+o(x^2)\\right)=x+\\frac{x^2}{2}+o(x^2)$."
  },
  {
    id: 64,
    partId: 2,
    typeId: 5,
    typeName: "Dạng 5: Khai triển Taylor - Maclaurin",
    difficulty: "trung-binh",
    question: "Khai triển Maclaurin đến $o(x^5)$ hàm số $f(x)=\\frac{x}{\\sqrt{1+x^2}}$.",
    solution: "$x(1+x^2)^{-1/2}=x\\left(1-\\frac{1}{2}x^2+\\frac{3}{8}x^4+o(x^4)\\right)=x-\\frac{1}{2}x^3+\\frac{3}{8}x^5+o(x^5)$."
  },
  {
    id: 65,
    partId: 2,
    typeId: 5,
    typeName: "Dạng 5: Khai triển Taylor - Maclaurin",
    difficulty: "trung-binh",
    question: "Khai triển Maclaurin đến $o(x^3)$ hàm số $f(x)=e^x\\sin x$.",
    solution: "$e^x\\sin x=\\left(1+x+\\frac{x^2}{2}+o(x^2)\\right)\\left(x-\\frac{x^3}{6}+o(x^3)\\right)=x+x^2+\\frac{x^3}{3}+o(x^3)$."
  },
  {
    id: 66,
    partId: 2,
    typeId: 5,
    typeName: "Dạng 5: Khai triển Taylor - Maclaurin",
    difficulty: "trung-binh",
    question: "Khai triển Maclaurin đến $o(x^3)$ hàm số $f(x)=\\arccos x$.",
    solution: "Ta có $(\\arccos x)'=-(1-x^2)^{-1/2}=-1-\\frac{x^2}{2}+o(x^2)$.\nLấy nguyên hàm hai vế kết hợp $\\arccos 0=\\frac{\\pi}{2}$ được:\n$$\\arccos x=\\frac{\\pi}{2}-x-\\frac{x^3}{6}+o(x^3).$$"
  },
  {
    id: 67,
    partId: 2,
    typeId: 5,
    typeName: "Dạng 5: Khai triển Taylor - Maclaurin",
    difficulty: "kha",
    question: "Khai triển Maclaurin đến $o(x^2)$ hàm số $f(x)=\\frac{(1+x)^{100}}{(1-2x)^{40}(1+2x)^{60}}$.",
    solution: "Lấy logarit tự nhiên:\n$$\\ln f(x)=100\\ln(1+x)-40\\ln(1-2x)-60\\ln(1+2x)$$\n$$=100\\left(x-\\frac{x^2}{2}\\right)-40(-2x-2x^2)-60(2x-2x^2)+o(x^2)=60x+150x^2+o(x^2).$$\nSuy ra $f(x)=e^{60x+150x^2+o(x^2)}=1+(60x+150x^2)+\\frac{1}{2}(60x)^2+o(x^2)=1+60x+1950x^2+o(x^2)$."
  },
  {
    id: 68,
    partId: 2,
    typeId: 5,
    typeName: "Dạng 5: Khai triển Taylor - Maclaurin",
    difficulty: "kha",
    question: "Khai triển Maclaurin đến $o(x^3)$ hàm số $f(x)=\\sqrt{1-2x+x^2}-\\sqrt[3]{1-3x+x^2}$ (trong lân cận $x=0$).",
    solution: "Trong lân cận $x=0$, $\\sqrt{1-2x+x^2}=|1-x|=1-x$.\nĐặt $u=-3x+x^2$, ta có:\n$$(1+u)^{1/3}=1+\\frac{1}{3}u-\\frac{1}{9}u^2+\\frac{5}{81}u^3+o(u^3)=1-x-\\frac{2}{3}x^2-x^3+o(x^3).$$\nSuy ra $f(x)=(1-x)-\\left(1-x-\\frac{2}{3}x^2-x^3+o(x^3)\\right)=\\frac{2}{3}x^2+x^3+o(x^3)$."
  },
  {
    id: 69,
    partId: 2,
    typeId: 5,
    typeName: "Dạng 5: Khai triển Taylor - Maclaurin",
    difficulty: "trung-binh",
    question: "Khai triển Maclaurin đến $o(x^3)$ hàm số $f(x)=\\tan x$.",
    solution: "$\\tan x=\\frac{\\sin x}{\\cos x}=\\left(x-\\frac{x^3}{6}+o(x^3)\\right)\\left(1+\\frac{x^2}{2}+o(x^2)\\right)=x+\\frac{x^3}{3}+o(x^3)$."
  },
  {
    id: 70,
    partId: 2,
    typeId: 5,
    typeName: "Dạng 5: Khai triển Taylor - Maclaurin",
    difficulty: "kha",
    question: "Khai triển Maclaurin đến $o(x^5)$ hàm số $f(x)=e^{2x-x^2}$.",
    solution: "$e^{2x-x^2}=e^{2x}\\cdot e^{-x^2}=\\left(1+2x+2x^2+\\frac{4}{3}x^3+\\frac{2}{3}x^4+\\frac{4}{15}x^5+o(x^5)\\right)\\left(1-x^2+\\frac{1}{2}x^4+o(x^5)\\right)$\n$=1+2x+x^2-\\frac{2}{3}x^3-\\frac{5}{6}x^4-\\frac{11}{15}x^5+o(x^5)$."
  },
  {
    id: 71,
    partId: 2,
    typeId: 5,
    typeName: "Dạng 5: Khai triển Taylor - Maclaurin",
    difficulty: "kha",
    question: "Khai triển Maclaurin đến $o(x^4)$ và đến $o(x^6)$ hàm số $f(x)=\\ln(\\cos x)$.",
    solution: "Đặt $t=\\cos x-1=-\\frac{x^2}{2}+\\frac{x^4}{24}-\\frac{x^6}{720}+o(x^6)$.\nDùng $\\ln(1+t)=t-\\frac{t^2}{2}+\\frac{t^3}{3}+o(t^3)$ ta được:\n• Đến $o(x^4)$: $\\ln(\\cos x)=-\\frac{x^2}{2}-\\frac{x^4}{12}+o(x^4)$.\n• Đến $o(x^6)$: $\\ln(\\cos x)=-\\frac{x^2}{2}-\\frac{x^4}{12}-\\frac{x^6}{45}+o(x^6)$."
  },
  {
    id: 72,
    partId: 2,
    typeId: 5,
    typeName: "Dạng 5: Khai triển Taylor - Maclaurin",
    difficulty: "kha",
    question: "Khai triển Maclaurin đến $o(x^3)$ hàm số $f(x)=\\sin(\\sin x)$.",
    solution: "$\\sin(\\sin x)=\\left(x-\\frac{x^3}{6}\\right)-\\frac{1}{6}\\left(x-\\frac{x^3}{6}\\right)^3+o(x^3)=x-\\frac{x^3}{3}+o(x^3)$."
  },
  {
    id: 73,
    partId: 2,
    typeId: 5,
    typeName: "Dạng 5: Khai triển Taylor - Maclaurin",
    difficulty: "kha",
    question: "Khai triển Maclaurin đến $o(x^3)$ hàm số $f(x)=e^{x\\cos x}$.",
    solution: "Đặt $w=x\\cos x=x-\\frac{x^3}{2}+o(x^3)$.\nKhi đó $e^w=1+w+\\frac{w^2}{2}+\\frac{w^3}{6}+o(x^3)=1+x+\\frac{x^2}{2}-\\frac{x^3}{3}+o(x^3)$."
  },
  {
    id: 74,
    partId: 2,
    typeId: 5,
    typeName: "Dạng 5: Khai triển Taylor - Maclaurin",
    difficulty: "kha",
    question: "Khai triển Maclaurin đến $o(x^n)$ các hàm số:\na) $f(x)=(x+5)e^{2x}$;\nb) $f(x)=\\ln\\frac{3+x}{2-x}$.",
    solution: "a) $f(x)=5+\\sum_{k=1}^{n}\\frac{2^{k-1}(k+10)}{k!}x^k+o(x^n)$.\nb) $f(x)=\\ln\\frac{3}{2}+\\ln\\left(1+\\frac{x}{3}\\right)-\\ln\\left(1-\\frac{x}{2}\\right)=\\ln\\frac{3}{2}+\\sum_{k=1}^{n}\\frac{1}{k}\\left(\\frac{1}{2^k}+\\frac{(-1)^{k-1}}{3^k}\\right)x^k+o(x^n)$."
  },
  {
    id: 75,
    partId: 2,
    typeId: 5,
    typeName: "Dạng 5: Khai triển Taylor - Maclaurin",
    difficulty: "kha",
    question: "Khai triển Taylor của hàm số $f(x)=\\ln(2x-x^2+3)$ tại lân cận $x_0=2$ đến $o((x-2)^n)$.",
    solution: "Phân tích $2x-x^2+3=3\\big(1-(x-2)\\big)\\left(1+\\frac{x-2}{3}\\right)$.\nSuy ra:\n$$f(x)=\\ln 3+\\sum_{k=1}^{n}\\left(\\frac{(-1)^{k-1}}{3^k}-1\\right)\\frac{(x-2)^k}{k}+o((x-2)^n).$$"
  },
  {
    id: 76,
    partId: 2,
    typeId: 5,
    typeName: "Dạng 5: Khai triển Taylor - Maclaurin",
    difficulty: "kha",
    question: "Khai triển Maclaurin đến $o(x^4)$ hàm số $f(x)=\\frac{1+x+x^2}{1-x+x^2}$.",
    solution: "$f(x)=1+\\frac{2x}{1-(x-x^2)}=1+2x\\big(1+(x-x^2)+(x-x^2)^2+(x-x^2)^3+o(x^3)\\big)=1+2x+2x^2-2x^4+o(x^4)$."
  },
  {
    id: 77,
    partId: 2,
    typeId: 5,
    typeName: "Dạng 5: Khai triển Taylor - Maclaurin",
    difficulty: "kha",
    question: "Khai triển Maclaurin đến $o(x^4)$ hàm số $f(x)=\\frac{x}{e^x-1}$.",
    solution: "$\\frac{x}{e^x-1}=\\frac{1}{1+\\frac{x}{2}+\\frac{x^2}{6}+\\frac{x^3}{24}+\\frac{x^4}{120}+o(x^4)}=1-\\frac{x}{2}+\\frac{x^2}{12}-\\frac{x^4}{720}+o(x^4)$."
  },
  {
    id: 78,
    partId: 2,
    typeId: 5,
    typeName: "Dạng 5: Khai triển Taylor - Maclaurin",
    difficulty: "kho",
    question: "Khai triển Maclaurin đến $o(x^{13})$ hàm số $f(x)=\\sqrt[3]{\\sin(x^3)}$.",
    solution: "$\\sin(x^3)=x^3\\left(1-\\frac{x^6}{6}+\\frac{x^{12}}{120}+o(x^{12})\\right)$.\nDùng khai triển $(1+u)^{1/3}$ với $u=-\\frac{x^6}{6}+\\frac{x^{12}}{120}+o(x^{12})$ ta được:\n$$\\sqrt[3]{\\sin(x^3)}=x-\\frac{x^7}{18}-\\frac{x^{13}}{3240}+o(x^{13}).$$"
  },
  {
    id: 79,
    partId: 2,
    typeId: 5,
    typeName: "Dạng 5: Khai triển Taylor - Maclaurin",
    difficulty: "kho",
    question: "Khai triển Maclaurin đến $o(x^6)$ hàm số $f(x)=\\ln\\frac{\\sin x}{x}$.",
    solution: "Ta có $\\frac{\\sin x}{x}=1-\\frac{x^2}{6}+\\frac{x^4}{120}-\\frac{x^6}{5040}+o(x^6)$.\nĐặt $t=-\\frac{x^2}{6}+\\frac{x^4}{120}-\\frac{x^6}{5040}+o(x^6)$ và khai triển $\\ln(1+t)$ đến $t^3$ ta thu được:\n$$\\ln\\frac{\\sin x}{x}=-\\frac{x^2}{6}-\\frac{x^4}{180}-\\frac{x^6}{2835}+o(x^6).$$"
  },
  {
    id: 80,
    partId: 2,
    typeId: 5,
    typeName: "Dạng 5: Khai triển Taylor - Maclaurin",
    difficulty: "kho",
    question: "Chứng minh công thức Taylor với phần dư dạng tích phân:\n$$f(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+\\frac{1}{n!}\\int_{x_0}^{x}f^{(n+1)}(t)(x-t)^n\\,dt.$$",
    solution: "Xuất phát từ $f(x)-f(x_0)=\\int_{x_0}^{x}f'(t)\\,dt$. Tích phân từng phần với $u=f'(t)$, $dv=-d(x-t)$ rồi lặp lại $n$ lần ta thu được công thức cần chứng minh."
  },

  /* ---------- Dạng 6: Câu 81 – Câu 95 ---------- */
  {
    id: 81,
    partId: 2,
    typeId: 6,
    typeName: "Dạng 6: Ứng dụng Taylor - Maclaurin tính giới hạn, tìm tham số & tính gần đúng",
    difficulty: "trung-binh",
    question: "Dùng khai triển Maclaurin tính gần đúng $\\sqrt{4{,}1}$ đến 4 chữ số thập phân.",
    solution: "$\\sqrt{4{,}1}=2(1+0{,}025)^{1/2}\\approx 2\\left(1+\\frac{0{,}025}{2}-\\frac{0{,}025^2}{8}+\\frac{0{,}025^3}{16}\\right)\\approx 2{,}0248$."
  },
  {
    id: 82,
    partId: 2,
    typeId: 6,
    typeName: "Dạng 6: Ứng dụng Taylor - Maclaurin tính giới hạn, tìm tham số & tính gần đúng",
    difficulty: "trung-binh",
    question: "Chứng minh công thức xấp xỉ $\\sqrt{1+x}\\approx 1+\\frac{1}{2}x-\\frac{1}{8}x^2$ có sai số nhỏ hơn $\\frac{1}{2}|x|^3$ khi $0<|x|<\\frac{1}{2}$.",
    solution: "Phần dư Lagrange cấp 3 có trị tuyệt đối là $|R_2(x)|=\\frac{|x|^3}{16(1+\\theta x)^{5/2}}$ ($0<\\theta<1$).\nKhi $0<|x|<\\frac{1}{2}$ thì $1+\\theta x>\\frac{1}{2}$, nên sai số $<\\frac{|x|^3}{16(1/2)^{5/2}}=\\frac{\\sqrt{2}}{4}|x|^3<\\frac{1}{2}|x|^3$."
  },
  {
    id: 83,
    partId: 2,
    typeId: 6,
    typeName: "Dạng 6: Ứng dụng Taylor - Maclaurin tính giới hạn, tìm tham số & tính gần đúng",
    difficulty: "trung-binh",
    question: "Dùng khai triển Maclaurin tính giới hạn $\\lim_{x\\to 0}\\frac{x-\\sin x}{x^3}$.",
    solution: "$\\lim_{x\\to 0}\\frac{x-(x-x^3/6+o(x^3))}{x^3}=\\frac{1}{6}$."
  },
  {
    id: 84,
    partId: 2,
    typeId: 6,
    typeName: "Dạng 6: Ứng dụng Taylor - Maclaurin tính giới hạn, tìm tham số & tính gần đúng",
    difficulty: "trung-binh",
    question: "Dùng khai triển Maclaurin tính giới hạn $\\lim_{x\\to 0}\\frac{e^{-x^2/2}-\\cos x}{x^3\\sin x}$.",
    solution: "$\\lim_{x\\to 0}\\frac{(1-x^2/2+x^4/8)-(1-x^2/2+x^4/24)+o(x^4)}{x^4+o(x^4)}=\\frac{1}{8}-\\frac{1}{24}=\\frac{1}{12}$."
  },
  {
    id: 85,
    partId: 2,
    typeId: 6,
    typeName: "Dạng 6: Ứng dụng Taylor - Maclaurin tính giới hạn, tìm tham số & tính gần đúng",
    difficulty: "kha",
    question: "Dùng khai triển Maclaurin tính giới hạn $\\lim_{x\\to 0}\\frac{1-\\sqrt{1+x^2}\\cos x}{x(\\tan x-\\sinh x)}$.",
    solution: "Khai triển đến bậc 4:\n• Tử số: $1-\\left(1+\\frac{x^2}{2}-\\frac{x^4}{8}+o(x^4)\\right)\\left(1-\\frac{x^2}{2}+\\frac{x^4}{24}+o(x^4)\\right)\\sim \\frac{x^4}{3}$.\n• Mẫu số: $x\\left(\\frac{x^3}{3}-\\frac{x^3}{6}+o(x^3)\\right)\\sim \\frac{x^4}{6}$.\nVậy giới hạn $L=2$."
  },
  {
    id: 86,
    partId: 2,
    typeId: 6,
    typeName: "Dạng 6: Ứng dụng Taylor - Maclaurin tính giới hạn, tìm tham số & tính gần đúng",
    difficulty: "kha",
    question: "Dùng khai triển Maclaurin tính giới hạn $\\lim_{x\\to 0}\\frac{(\\cosh x-1)\\ln(1+x)-x^3/2}{x(\\sin x-\\arcsin x)}$.",
    solution: "Khai triển đến bậc 4:\n• Tử số: $\\left(\\frac{x^2}{2}+\\frac{x^4}{24}+o(x^4)\\right)\\left(x-\\frac{x^2}{2}+o(x^2)\\right)-\\frac{x^3}{2}\\sim -\\frac{x^4}{4}$.\n• Mẫu số: $x\\left(-\\frac{x^3}{6}-\\frac{x^3}{6}+o(x^3)\\right)\\sim -\\frac{x^4}{3}$.\nVậy giới hạn $L=\\frac{3}{4}$."
  },
  {
    id: 87,
    partId: 2,
    typeId: 6,
    typeName: "Dạng 6: Ứng dụng Taylor - Maclaurin tính giới hạn, tìm tham số & tính gần đúng",
    difficulty: "kha",
    question: "Tìm $a,b\\in\\mathbb{R}$ để giới hạn sau tồn tại hữu hạn:\n$$I=\\lim_{x\\to 0}\\left(\\frac{1}{\\sin^3 x}-\\frac{1}{x^3}-\\frac{a}{x^2}+\\frac{b}{x}\\right).$$",
    solution: "Quy đồng mẫu số $x^3\\sin^3 x\\sim x^6$, tử số là:\n$$x^3-\\sin^3 x(1+ax-bx^2)=-ax^4+\\left(\\frac{1}{2}+b\\right)x^5+\\frac{a}{2}x^6+o(x^6).$$\nĐể giới hạn tồn tại hữu hạn thì hệ số của $x^4$ và $x^5$ phải bằng $0$, tức là $a=0$ và $b=-\\frac{1}{2}$ (lúc đó $I=0$). (Nếu đề là $-\\frac{b}{x}$ thì $a=0, b=\\frac{1}{2}$)."
  },
  {
    id: 88,
    partId: 2,
    typeId: 6,
    typeName: "Dạng 6: Ứng dụng Taylor - Maclaurin tính giới hạn, tìm tham số & tính gần đúng",
    difficulty: "kha",
    question: "Tìm $a,b\\in\\mathbb{R}$ sao cho $\\lim_{x\\to 0}\\frac{ax^2+b\\ln(\\cos x)}{x^4}=1$.",
    solution: "$ax^2+b\\ln(\\cos x)=\\left(a-\\frac{b}{2}\\right)x^2-\\frac{b}{12}x^4+o(x^4)$.\nĐể giới hạn bằng $1$ cần $a-\\frac{b}{2}=0$ và $-\\frac{b}{12}=1 \\iff b=-12, a=-6$."
  },
  {
    id: 89,
    partId: 2,
    typeId: 6,
    typeName: "Dạng 6: Ứng dụng Taylor - Maclaurin tính giới hạn, tìm tham số & tính gần đúng",
    difficulty: "kha",
    question: "Chứng minh rằng nếu $f''(x)$ tồn tại thì $\\lim_{h\\to 0}\\frac{f(x+h)-2f(x)+f(x-h)}{h^2}=f''(x)$.",
    solution: "Khai triển Taylor đến cấp 2 với phần dư Peano:\n$$f(x\\pm h)=f(x)\\pm hf'(x)+\\frac{h^2}{2}f''(x)+o(h^2).$$\nCộng hai biểu thức rồi trừ $2f(x)$ được $h^2 f''(x)+o(h^2)$. Chia cho $h^2$ và cho $h\\to 0$ suy ra $f''(x)$."
  },
  {
    id: 90,
    partId: 2,
    typeId: 6,
    typeName: "Dạng 6: Ứng dụng Taylor - Maclaurin tính giới hạn, tìm tham số & tính gần đúng",
    difficulty: "kha",
    question: "Chứng minh rằng nếu $f''(x)$ tồn tại thì $\\lim_{h\\to 0}\\frac{f(x+2h)-2f(x+h)+f(x)}{h^2}=f''(x)$.",
    solution: "Tương tự Câu 89, khai triển $f(x+2h)$ và $f(x+h)$ đến cấp 2 phần dư Peano:\n$$f(x+2h)-2f(x+h)+f(x)=h^2 f''(x)+o(h^2).$$\nChia cho $h^2$ và cho $h\\to 0$ suy ra $f''(x)$."
  },
  {
    id: 91,
    partId: 2,
    typeId: 6,
    typeName: "Dạng 6: Ứng dụng Taylor - Maclaurin tính giới hạn, tìm tham số & tính gần đúng",
    difficulty: "kho",
    question: "Cho $f,g\\in C^2([0,1])$, $g'(x)\\ne 0$ trên $(0,1)$ và $f'(0)g''(0)\\ne f''(0)g'(0)$. Với $\\theta(x)\\in(0,x)$ thỏa mãn $\\frac{f(x)-f(0)}{g(x)-g(0)}=\\frac{f'(\\theta(x))}{g'(\\theta(x))}$, tính $\\lim_{x\\to 0^+}\\frac{\\theta(x)}{x}$.",
    solution: "Khai triển Taylor vế trái: $\\frac{f'(0)+\\frac{x}{2}f''(\\theta_1 x)}{g'(0)+\\frac{x}{2}g''(\\theta_2 x)}$; vế phải: $\\frac{f'(0)+\\theta(x)f''(\\theta_3 x)}{g'(0)+\\theta(x)g''(\\theta_4 x)}$.\nNhân chéo, rút gọn, chia hai vế cho $x$ rồi cho $x\\to 0^+$ (dùng giả thiết $f'(0)g''(0)\\ne f''(0)g'(0)$) ta thu được $\\lim_{x\\to 0^+}\\frac{\\theta(x)}{x}=\\frac{1}{2}$."
  },
  {
    id: 92,
    partId: 2,
    typeId: 6,
    typeName: "Dạng 6: Ứng dụng Taylor - Maclaurin tính giới hạn, tìm tham số & tính gần đúng",
    difficulty: "kho",
    question: "Chứng minh nếu $f^{(n+1)}(x)\\ne 0$ và $\\theta(h)\\in(0,1)$ thỏa công thức Taylor:\n$$f(x+h)=\\sum_{k=0}^{n-1}\\frac{h^k}{k!}f^{(k)}(x)+\\frac{h^n}{n!}f^{(n)}(x+\\theta(h)h)$$\nthì $\\lim_{h\\to 0}\\theta(h)=\\frac{1}{n+1}$.",
    solution: "So sánh khai triển đã cho với khai triển Taylor đến cấp $n+1$ phần dư Peano, trừ vế theo vế ta được:\n$$\\frac{f^{(n)}(x+\\theta(h)h)-f^{(n)}(x)}{\\theta(h)h}\\cdot\\theta(h)=\\frac{f^{(n+1)}(x)}{n+1}+o(1).$$\nCho $h\\to 0$, do $f^{(n+1)}(x)\\ne 0$ suy ra $\\lim_{h\\to 0}\\theta(h)=\\frac{1}{n+1}$."
  },
  {
    id: 93,
    partId: 2,
    typeId: 6,
    typeName: "Dạng 6: Ứng dụng Taylor - Maclaurin tính giới hạn, tìm tham số & tính gần đúng",
    difficulty: "kho",
    question: "Giả sử $f''$ tồn tại và bị chặn trên $(0,+\\infty)$. Chứng minh nếu $\\lim_{x\\to +\\infty}f(x)=0$ thì $\\lim_{x\\to +\\infty}f'(x)=0$.",
    solution: "Với $|f''|\\le M$, từ $f(x+h)=f(x)+f'(x)h+\\frac{h^2}{2}f''(\\xi)$ ($h>0$) suy ra $|f'(x)|\\le \\frac{|f(x+h)-f(x)|}{h}+\\frac{Mh}{2}$.\nVới $\\varepsilon>0$ bất kỳ, chọn $h=\\sqrt{2\\varepsilon/M}$ rồi chọn $x_0$ đủ lớn để $|f(x+h)-f(x)|<\\varepsilon$ ($\\forall x>x_0$) $\\Rightarrow |f'(x)|\\le\\sqrt{2\\varepsilon M}\\to 0$."
  },
  {
    id: 94,
    partId: 2,
    typeId: 6,
    typeName: "Dạng 6: Ứng dụng Taylor - Maclaurin tính giới hạn, tìm tham số & tính gần đúng",
    difficulty: "kho",
    question: "Giả sử $f\\in C^2(0,+\\infty)$ thỏa $\\lim_{x\\to +\\infty}xf(x)=0$ và $\\lim_{x\\to +\\infty}xf''(x)=0$. Chứng minh $\\lim_{x\\to +\\infty}xf'(x)=0$.",
    solution: "Từ $f(x+1)=f(x)+f'(x)+\\frac{1}{2}f''(\\xi)$ ($\\xi\\in(x,x+1)$), nhân hai vế với $x$:\n$$xf'(x)=\\frac{x}{x+1}(x+1)f(x+1)-xf(x)-\\frac{1}{2}\\cdot\\frac{x}{\\xi}\\cdot\\xi f''(\\xi)\\to 0 \\quad (x\\to +\\infty).$$"
  },
  {
    id: 95,
    partId: 2,
    typeId: 6,
    typeName: "Dạng 6: Ứng dụng Taylor - Maclaurin tính giới hạn, tìm tham số & tính gần đúng",
    difficulty: "kho",
    question: "Giả sử $f\\in C^2(0,1)$ thỏa $\\lim_{x\\to 1^-}f(x)=0$ và $(1-x)^2|f''(x)|\\le M$. Chứng minh $\\lim_{x\\to 1^-}(1-x)f'(x)=0$.",
    solution: "Tương tự Câu 93, chọn $u=x+\\varepsilon(1-x)$ ($0<\\varepsilon<1/2$) trong công thức Taylor $f(u)=f(x)+f'(x)(u-x)+\\frac{1}{2}f''(\\xi)(u-x)^2$, rút $(1-x)|f'(x)|$, cho $x\\to 1^-$ rồi $\\varepsilon\\to 0^+$ suy ra đpcm."
  },

  /* ---------- Dạng 7: Câu 96 – Câu 108 ---------- */
  {
    id: 96,
    partId: 2,
    typeId: 7,
    typeName: "Dạng 7: Ứng dụng Maclaurin tính đạo hàm cấp cao tại điểm x = 0",
    difficulty: "trung-binh",
    question: "Tính $y^{(100)}(0)$ với $y=e^{x^2}$.",
    solution: "$e^{x^2}=\\sum_{k=0}^{\\infty}\\frac{x^{2k}}{k!} \\Rightarrow a_{100}=\\frac{1}{50!} \\Rightarrow y^{(100)}(0)=\\frac{100!}{50!}$."
  },
  {
    id: 97,
    partId: 2,
    typeId: 7,
    typeName: "Dạng 7: Ứng dụng Maclaurin tính đạo hàm cấp cao tại điểm x = 0",
    difficulty: "trung-binh",
    question: "Tính $y^{(10)}(0)$ với các hàm số:\na) $y=e^{x^2}$;\nb) $y=e^{-x^2}$.",
    solution: "a) $y^{(10)}(0)=\\frac{10!}{5!}=30240$.\nb) $y^{(10)}(0)=-\\frac{10!}{5!}=-30240$."
  },
  {
    id: 98,
    partId: 2,
    typeId: 7,
    typeName: "Dạng 7: Ứng dụng Maclaurin tính đạo hàm cấp cao tại điểm x = 0",
    difficulty: "trung-binh",
    question: "Tính $y^{(10)}(0)$ với các hàm số:\na) $y=\\arctan x$;\nb) $y=\\operatorname{arccot} x$.",
    solution: "$\\arctan x$ là hàm lẻ nên đạo hàm cấp chẵn tại $0$ đều bằng $0 \\Rightarrow (\\arctan x)^{(10)}(0)=0$.\nDo $\\operatorname{arccot} x=\\frac{\\pi}{2}-\\arctan x \\Rightarrow (\\operatorname{arccot} x)^{(10)}(0)=0$."
  },
  {
    id: 99,
    partId: 2,
    typeId: 7,
    typeName: "Dạng 7: Ứng dụng Maclaurin tính đạo hàm cấp cao tại điểm x = 0",
    difficulty: "trung-binh",
    question: "Cho hàm số $f(x)=\\frac{x}{1+x^3}$. Tính $f^{(10)}(0)$ và vi phân $d^{10}f(0)$.",
    solution: "$f(x)=x(1-x^3+x^6-x^9+o(x^9))=x-x^4+x^7-x^{10}+o(x^{10})$.\nSuy ra $f^{(10)}(0)=-10!$ và $d^{10}f(0)=-10!\\,dx^{10}$."
  },
  {
    id: 100,
    partId: 2,
    typeId: 7,
    typeName: "Dạng 7: Ứng dụng Maclaurin tính đạo hàm cấp cao tại điểm x = 0",
    difficulty: "trung-binh",
    question: "Tính $y^{(10)}(0)$ với $y(x)=\\sin(x^2)$.",
    solution: "$\\sin(x^2)=x^2-\\frac{x^6}{3!}+\\frac{x^{10}}{5!}+o(x^{10}) \\Rightarrow y^{(10)}(0)=\\frac{10!}{5!}=30240$."
  },
  {
    id: 101,
    partId: 2,
    typeId: 7,
    typeName: "Dạng 7: Ứng dụng Maclaurin tính đạo hàm cấp cao tại điểm x = 0",
    difficulty: "trung-binh",
    question: "Tính $y^{(10)}(0)$ với $y(x)=\\cos(x^2)$.",
    solution: "$\\cos(x^2)=1-\\frac{x^4}{2!}+\\frac{x^8}{4!}-\\frac{x^{12}}{6!}+\\cdots$. Không có số hạng $x^{10}$ nên $y^{(10)}(0)=0$."
  },
  {
    id: 102,
    partId: 2,
    typeId: 7,
    typeName: "Dạng 7: Ứng dụng Maclaurin tính đạo hàm cấp cao tại điểm x = 0",
    difficulty: "kha",
    question: "Tính $y^{(9)}(0)$ với $f(x)=\\ln(1-x+x^2)$.",
    solution: "Viết $\\ln(1-x+x^2)=\\ln(1+x^3)-\\ln(1+x)$.\nHệ số của $x^9$ là $\\frac{1}{3}-\\frac{1}{9}=\\frac{2}{9} \\Rightarrow y^{(9)}(0)=\\frac{2}{9}\\cdot 9!=2\\cdot 8!$."
  },
  {
    id: 103,
    partId: 2,
    typeId: 7,
    typeName: "Dạng 7: Ứng dụng Maclaurin tính đạo hàm cấp cao tại điểm x = 0",
    difficulty: "kha",
    question: "Tính $y^{(9)}(0)$ với $g(x)=\\ln(1+x+x^2)$.",
    solution: "Viết $\\ln(1+x+x^2)=\\ln(1-x^3)-\\ln(1-x)$.\nHệ số của $x^9$ là $-\\frac{1}{3}+\\frac{1}{9}=-\\frac{2}{9} \\Rightarrow y^{(9)}(0)=-2\\cdot 8!$."
  },
  {
    id: 104,
    partId: 2,
    typeId: 7,
    typeName: "Dạng 7: Ứng dụng Maclaurin tính đạo hàm cấp cao tại điểm x = 0",
    difficulty: "kha",
    question: "Tính đạo hàm cấp $n$ tại $0$: $(\\arcsin x)^{(n)}\\big|_{x=0}$.",
    solution: "$\\arcsin x$ là hàm lẻ nên với $n$ chẵn: $(\\arcsin x)^{(n)}(0)=0$.\nVới $n=2k+1$ lẻ: khai triển $(1-x^2)^{-1/2}$ rồi lấy nguyên hàm từng số hạng, ta được $(\\arcsin x)^{(2k+1)}(0)=((2k-1)!!)^2$ (quy ước $(-1)!!=1$)."
  },
  {
    id: 105,
    partId: 2,
    typeId: 7,
    typeName: "Dạng 7: Ứng dụng Maclaurin tính đạo hàm cấp cao tại điểm x = 0",
    difficulty: "kho",
    question: "Cho đa thức $P(x)=\\sum_{k=1}^{m+1}\\binom{m+1}{k}(-1)^k(x-k)^m$. Dùng khai triển Taylor chứng minh $P(x)\\equiv 0$.",
    solution: "$P$ có bậc $\\le m$. Đạo hàm nhiều lần đẳng thức $(1-y)^{m+1}=\\sum_{k=0}^{m+1}\\binom{m+1}{k}(-1)^k y^k$ rồi thay $y=1$ ta chứng minh được $P^{(j)}(0)=0$ với mọi $j=0,1,\\dots,m$, suy ra $P(x)\\equiv 0$."
  },
  {
    id: 106,
    partId: 2,
    typeId: 7,
    typeName: "Dạng 7: Ứng dụng Maclaurin tính đạo hàm cấp cao tại điểm x = 0",
    difficulty: "kho",
    question: "Cho $f\\in C^\\infty(-1,1)$ và $f(0)=0$. Đặt $g(x)=\\frac{f(x)}{x}$ ($x\\ne 0$) và $g(0)=f'(0)$. Chứng minh $g\\in C^\\infty(-1,1)$ và $g^{(n)}(0)=\\frac{f^{(n+1)}(0)}{n+1}$.",
    solution: "Áp dụng công thức Taylor cho $f$ tại $0$ (hoặc công thức Leibniz cho $g(x)=f(x)x^{-1}$ kết hợp quy tắc L'Hôpital theo quy nạp), ta thu được $g^{(n)}(0)=\\frac{f^{(n+1)}(0)}{n+1}$ và $g^{(n)}$ liên tục tại $0$."
  },
  {
    id: 107,
    partId: 2,
    typeId: 7,
    typeName: "Dạng 7: Ứng dụng Maclaurin tính đạo hàm cấp cao tại điểm x = 0",
    difficulty: "kho",
    question: "Cho $\\lambda_1,\\dots,\\lambda_n$ thỏa $\\sum_{j=1}^{n}\\lambda_j^k>0$ ($\\forall k\\in\\mathbb{N}^*$). Đặt $f(x)=\\prod_{j=1}^{n}(1-\\lambda_j x)^{-1}$. Chứng minh $f^{(k)}(0)>0$ với mọi $k\\in\\mathbb{N}^*$.",
    solution: "Đặt $g(x)=(\\ln f(x))'=\\sum_{j=1}^{n}\\frac{\\lambda_j}{1-\\lambda_j x} \\Rightarrow f'(x)=f(x)g(x)$.\nDễ thấy $g^{(i)}(0)=i!\\sum_{j=1}^{n}\\lambda_j^{i+1}>0$. Áp dụng công thức Leibniz cho $f^{(k)}(0)=(f\\cdot g)^{(k-1)}(0)$ và quy nạp suy ra $f^{(k)}(0)>0$."
  },
  {
    id: 108,
    partId: 2,
    typeId: 7,
    typeName: "Dạng 7: Ứng dụng Maclaurin tính đạo hàm cấp cao tại điểm x = 0",
    difficulty: "kho",
    question: "Cho $P$ là đa thức bậc $n$. Chứng minh:\n$$\\sum_{k=0}^{n}\\frac{P^{(k)}(0)}{(k+1)!}x^{k+1}=\\sum_{k=0}^{n}(-1)^k\\frac{P^{(k)}(x)}{(k+1)!}x^{k+1}.$$",
    solution: "Đặt $L(x)$ và $R(x)$ là hai vế. Ta có $L(0)=R(0)=0$, đồng thời $L'(x)=P(x)$ và $R'(x)=P(x)+(-1)^n\\frac{P^{(n+1)}(x)}{(n+1)!}x^{n+1}=P(x)$ (vì $\\deg P=n$). Suy ra $L(x)\\equiv R(x)$."
  },

  /* ---------- Dạng 8: Câu 109 – Câu 120 ---------- */
  {
    id: 109,
    partId: 2,
    typeId: 8,
    typeName: "Dạng 8: Quy tắc L'Hôpital và giới hạn liên quan đến đạo hàm",
    difficulty: "trung-binh",
    question: "Xét sự tồn tại của giới hạn $I=\\lim_{x\\to \\pi/2}\\frac{\\cos x}{(x-\\pi/2)^2}$.",
    solution: "Dùng quy tắc L'Hôpital: $\\lim_{x\\to \\pi/2}\\frac{-\\sin x}{2(x-\\pi/2)}$.\nGiới hạn trái bằng $+\\infty$, giới hạn phải bằng $-\\infty$ nên không tồn tại giới hạn $I$."
  },
  {
    id: 110,
    partId: 2,
    typeId: 8,
    typeName: "Dạng 8: Quy tắc L'Hôpital và giới hạn liên quan đến đạo hàm",
    difficulty: "trung-binh",
    question: "Tính giới hạn $I=\\lim_{x\\to 0^+}\\frac{\\ln x}{\\sqrt{1+x^2}\\cot x}$.",
    solution: "$I=\\lim_{x\\to 0^+}\\frac{1}{\\sqrt{1+x^2}}\\cdot\\lim_{x\\to 0^+}\\frac{\\ln x}{\\cot x}=1\\cdot\\lim_{x\\to 0^+}\\frac{1/x}{-1/\\sin^2 x}=\\lim_{x\\to 0^+}\\frac{-\\sin^2 x}{x}=0$."
  },
  {
    id: 111,
    partId: 2,
    typeId: 8,
    typeName: "Dạng 8: Quy tắc L'Hôpital và giới hạn liên quan đến đạo hàm",
    difficulty: "trung-binh",
    question: "Tính giới hạn $I=\\lim_{x\\to 0^+}x^\\alpha\\ln x$ với $\\alpha>0$.",
    solution: "$I=\\lim_{x\\to 0^+}\\frac{\\ln x}{x^{-\\alpha}}=\\lim_{x\\to 0^+}\\frac{1/x}{-\\alpha x^{-\\alpha-1}}=-\\frac{1}{\\alpha}\\lim_{x\\to 0^+}x^\\alpha=0$."
  },
  {
    id: 112,
    partId: 2,
    typeId: 8,
    typeName: "Dạng 8: Quy tắc L'Hôpital và giới hạn liên quan đến đạo hàm",
    difficulty: "trung-binh",
    question: "Tính giới hạn $I=\\lim_{x\\to 0}\\left(\\frac{1}{x^2}-\\frac{1}{\\sin^2 x}\\right)$.",
    solution: "Quy đồng thành $\\frac{\\sin^2 x-x^2}{x^2\\sin^2 x}$, dùng L'Hôpital 2 lần (hoặc khai triển $\\sin x=x-\\frac{x^3}{6}+o(x^3)$) thu được $I=-\\frac{1}{3}$."
  },
  {
    id: 113,
    partId: 2,
    typeId: 8,
    typeName: "Dạng 8: Quy tắc L'Hôpital và giới hạn liên quan đến đạo hàm",
    difficulty: "trung-binh",
    question: "Tính giới hạn $I=\\lim_{x\\to 0}\\frac{e^{x^2}-(\\cos x)^{\\sqrt{2}}}{x^2}$.",
    solution: "Tách thành $\\lim_{x\\to 0}\\frac{e^{x^2}-1}{x^2}+\\lim_{x\\to 0}\\frac{1-(\\cos x)^{\\sqrt{2}}}{x^2}=1+\\frac{\\sqrt{2}}{2}$."
  },
  {
    id: 114,
    partId: 2,
    typeId: 8,
    typeName: "Dạng 8: Quy tắc L'Hôpital và giới hạn liên quan đến đạo hàm",
    difficulty: "trung-binh",
    question: "Giả sử $f,g$ khả vi tại $a$. Tính:\na) $\\lim_{x\\to a}\\frac{xf(a)-af(x)}{x-a}$;\nb) $\\lim_{x\\to a}\\frac{f(x)g(a)-f(a)g(x)}{x-a}$.",
    solution: "a) Thêm bớt $af(a)$ trên tử, ta được $f(a)-af'(a)$.\nb) Thêm bớt $f(a)g(a)$ trên tử, ta được $f'(a)g(a)-f(a)g'(a)$."
  },
  {
    id: 115,
    partId: 2,
    typeId: 8,
    typeName: "Dạng 8: Quy tắc L'Hôpital và giới hạn liên quan đến đạo hàm",
    difficulty: "kha",
    question: "Giả sử $f(a)>0$ và $f$ khả vi tại $a>0$. Tính:\na) $\\lim_{n\\to\\infty}\\left(\\frac{f(a+1/n)}{f(a)}\\right)^{1/n}$;\nb) $\\lim_{x\\to a}\\left(\\frac{f(x)}{f(a)}\\right)^{\\frac{1}{\\ln x-\\ln a}}$.",
    solution: "a) Lấy $\\ln$: $\\lim_{n\\to\\infty}\\frac{1}{n^2}\\cdot\\frac{\\ln f(a+1/n)-\\ln f(a)}{1/n}=0\\cdot\\frac{f'(a)}{f(a)}=0 \\Rightarrow$ giới hạn bằng $e^0=1$.\nb) Lấy $\\ln$: $\\lim_{x\\to a}\\frac{\\ln f(x)-\\ln f(a)}{x-a}\\cdot\\frac{x-a}{\\ln x-\\ln a}=a\\frac{f'(a)}{f(a)} \\Rightarrow$ giới hạn bằng $e^{af'(a)/f(a)}$."
  },
  {
    id: 116,
    partId: 2,
    typeId: 8,
    typeName: "Dạng 8: Quy tắc L'Hôpital và giới hạn liên quan đến đạo hàm",
    difficulty: "kha",
    question: "Cho $f$ khả vi tại $a$ (riêng câu b khả vi tại $0$ với $f'(0)\\ne 0$). Tính các giới hạn:\na) $\\lim_{x\\to a}\\frac{a^n f(x)-x^n f(a)}{x-a}$;\nb) $\\lim_{x\\to 0}\\frac{f(x)e^x-f(0)}{f(x)\\cos x-f(0)}$;\nc) $\\lim_{n\\to\\infty}n\\left(\\sum_{j=1}^{k}f\\left(a+\\frac{j}{n}\\right)-kf(a)\\right)$;\nd) $\\lim_{n\\to\\infty}\\left(\\sum_{j=1}^{n}f\\left(a+\\frac{j}{n^2}\\right)-nf(a)\\right)$.",
    solution: "a) $a^n f'(a)-na^{n-1}f(a)$.\nb) $\\frac{f'(0)+f(0)}{f'(0)}$.\nc) $\\frac{k(k+1)}{2}f'(a)$.\nd) $\\frac{1}{2}f'(a)$."
  },
  {
    id: 117,
    partId: 2,
    typeId: 8,
    typeName: "Dạng 8: Quy tắc L'Hôpital và giới hạn liên quan đến đạo hàm",
    difficulty: "kha",
    question: "Giả sử $f(0)=0$ và $f$ khả vi tại $0$. Tính $\\lim_{x\\to 0}\\frac{1}{x}\\left(f(x)+f\\left(\\frac{x}{2}\\right)+\\cdots+f\\left(\\frac{x}{k}\\right)\\right)$.",
    solution: "$\\lim_{x\\to 0}\\sum_{j=1}^{k}\\frac{1}{j}\\cdot\\frac{f(x/j)-f(0)}{x/j}=\\left(1+\\frac{1}{2}+\\cdots+\\frac{1}{k}\\right)f'(0)$."
  },
  {
    id: 118,
    partId: 2,
    typeId: 8,
    typeName: "Dạng 8: Quy tắc L'Hôpital và giới hạn liên quan đến đạo hàm",
    difficulty: "kha",
    question: "Cho $f$ khả vi tại $a$ và hai dãy $\\{x_n\\},\\{z_n\\}$ hội tụ về $a$ thỏa $x_n<a<z_n$. Chứng minh $\\lim_{n\\to\\infty}\\frac{f(x_n)-f(z_n)}{x_n-z_n}=f'(a)$.",
    solution: "Viết $\\frac{f(x_n)-f(z_n)}{x_n-z_n}=\\frac{f(x_n)-f(a)}{x_n-a}\\cdot\\frac{x_n-a}{x_n-z_n}+\\frac{f(z_n)-f(a)}{z_n-a}\\cdot\\frac{a-z_n}{x_n-z_n}$.\nHai trọng số đều dương và có tổng bằng $1$, còn hai tỉ số sai phân đều tiến về $f'(a)$ nên theo nguyên lý kẹp giới hạn bằng $f'(a)$."
  },
  {
    id: 119,
    partId: 2,
    typeId: 8,
    typeName: "Dạng 8: Quy tắc L'Hôpital và giới hạn liên quan đến đạo hàm",
    difficulty: "kho",
    question: "Cho $f$ khả vi trên $(0,+\\infty)$. Chứng minh nếu $\\lim_{x\\to +\\infty}(f(x)+f'(x))=0$ thì $\\lim_{x\\to +\\infty}f(x)=0$.",
    solution: "Áp dụng định lý Cauchy cho $e^x f(x)$ và $e^x$ trên $[a,x]$ (hoặc quy tắc L'Hôpital dạng $\\frac{*}{\\infty}$ cho $\\frac{e^x f(x)}{e^x}$):\n$$\\lim_{x\\to +\\infty}f(x)=\\lim_{x\\to +\\infty}\\frac{e^x f(x)}{e^x}=\\lim_{x\\to +\\infty}\\frac{e^x(f(x)+f'(x))}{e^x}=0.$$"
  },
  {
    id: 120,
    partId: 2,
    typeId: 8,
    typeName: "Dạng 8: Quy tắc L'Hôpital và giới hạn liên quan đến đạo hàm",
    difficulty: "kho",
    question: "Cho $f$ khả vi cấp 3 trên $(0,+\\infty)$ với $f,f',f''>0$. Chứng minh nếu $\\lim_{x\\to\\infty}\\frac{f'(x)f'''(x)}{[f''(x)]^2}=c$ ($c\\ne 1$) thì $\\lim_{x\\to\\infty}\\frac{f(x)f''(x)}{[f'(x)]^2}=\\frac{1}{2-c}$.",
    solution: "Dùng L'Hôpital: $\\lim_{x\\to\\infty}\\left(1-\\frac{f'(x)}{xf''(x)}\\right)=\\lim_{x\\to\\infty}\\frac{(x-f'(x)/f''(x))'}{x'}=c \\Rightarrow \\lim_{x\\to\\infty}\\frac{xf''(x)}{f'(x)}=\\frac{1}{1-c}$.\nLại dùng L'Hôpital: $\\lim_{x\\to\\infty}\\frac{xf'(x)}{f(x)}=\\lim_{x\\to\\infty}\\frac{f'(x)+xf''(x)}{f'(x)}=1+\\frac{1}{1-c}=\\frac{2-c}{1-c}$.\nSuy ra $\\lim_{x\\to\\infty}\\frac{f(x)f''(x)}{[f'(x)]^2}=\\lim_{x\\to\\infty}\\frac{xf''(x)}{f'(x)}\\cdot\\frac{f(x)}{xf'(x)}=\\frac{1}{1-c}\\cdot\\frac{1-c}{2-c}=\\frac{1}{2-c}$."
  }
);
