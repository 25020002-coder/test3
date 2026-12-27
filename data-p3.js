/* Tập 3/5: Cực trị, Điểm uốn, Tiệm cận, Đường cong tham số & Tọa độ cực (Câu 121 – Câu 185) */
window.GT1_DATA = window.GT1_DATA || { parts: [], questions: [] };

window.GT1_DATA.parts.push({
  partId: 3,
  title: "Tập 3/5: Cực trị, Điểm uốn, Tiệm cận, Đường cong tham số & Tọa độ cực",
  theoryHtml:
    "<h3>1.1 Tính đơn điệu, cực trị và điểm uốn</h3>" +
    "<ul>" +
    "<li><strong>Tính đơn điệu:</strong> Nếu $f'(x)\\ge 0$ (dấu bằng tại hữu hạn điểm) trên khoảng $I$ thì $f$ đồng biến trên $I$; nếu $f'(x)\\le 0$ thì $f$ nghịch biến trên $I$.</li>" +
    "<li><strong>Quy trình tìm cực trị của $y=f(x)$:</strong><br>" +
    "B1. Tìm tập xác định $D$.<br>" +
    "B2. Tìm các điểm tới hạn $x_0\\in D$ thỏa $f'(x_0)=0$ hoặc không tồn tại $f'(x_0)$.<br>" +
    "B3. Xét dấu $f'(x)$ (hoặc tính $f''(x_0)$ nếu $f'(x_0)=0$: $f''(x_0)>0 \\Rightarrow$ cực tiểu; $f''(x_0)<0 \\Rightarrow$ cực đại).<br>" +
    "B4. Kết luận điểm cực trị và giá trị cực trị.</li>" +
    "<li><strong>Tính lồi, lõm và điểm uốn:</strong> Nếu $f''(x)\\ge 0$ trên $(a,b)$ thì $f$ lồi (bề lõm hướng lên); nếu $f''(x)\\le 0$ thì $f$ lõm. Điểm $x_0$ mà qua đó $f''(x)$ đổi dấu là hoành độ điểm uốn.</li>" +
    "</ul>" +
    "<h3>1.2 Tiệm cận của đồ thị hàm số và đường cong tham số</h3>" +
    "<ul>" +
    "<li><strong>Hàm tường minh $y=f(x)$:</strong><br>" +
    "• Tiệm cận đứng (TCĐ): $x=x_0$ nếu $\\lim_{x\\to x_0^+}f(x)=\\pm\\infty$ hoặc $\\lim_{x\\to x_0^-}f(x)=\\pm\\infty$.<br>" +
    "• Tiệm cận ngang (TCN): $y=a$ nếu $\\lim_{x\\to+\\infty}f(x)=a$ hoặc $\\lim_{x\\to-\\infty}f(x)=a$.<br>" +
    "• Tiệm cận xiên (TCX): $y=ax+b$ nếu tồn tại hữu hạn $a=\\lim_{x\\to\\pm\\infty}\\dfrac{f(x)}{x}$ và $b=\\lim_{x\\to\\pm\\infty}(f(x)-ax)$.</li>" +
    "<li><strong>Đường cong tham số $\\begin{cases}x=x(t)\\\\ y=y(t)\\end{cases}$:</strong> Xét các giá trị $t_0$ mà $x(t)\\to\\infty$ hoặc $y(t)\\to\\infty$:<br>" +
    "• $x(t)\\to x_0$ và $y(t)\\to\\infty \\Rightarrow x=x_0$ là TCĐ.<br>" +
    "• $x(t)\\to\\infty$ và $y(t)\\to y_0 \\Rightarrow y=y_0$ là TCN.<br>" +
    "• $x(t)\\to\\infty$ và $y(t)\\to\\infty$: tính $a=\\lim_{t\\to t_0}\\dfrac{y(t)}{x(t)}$ và $b=\\lim_{t\\to t_0}(y(t)-ax(t)) \\Rightarrow y=ax+b$ là TCX.</li>" +
    "</ul>" +
    "<h3>1.3 Phương pháp Newton và hệ tọa độ cực</h3>" +
    "<ul>" +
    "<li><strong>Phương pháp Newton (tiếp tuyến):</strong> Tìm nghiệm gần đúng của $f(x)=0$ trên $(a,b)$ khi $f(a)f(b)<0$ và $f',f''$ không đổi dấu: $$x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}$$Độ chênh hai bước lặp (dùng kiểm tra mức độ hội tụ): $|x_{n+1}-x_n|$.</li>" +
    "<li><strong>Hệ tọa độ cực:</strong> $x=r\\cos\\varphi,\\ y=r\\sin\\varphi$; $r=\\sqrt{x^2+y^2},\\ \\tan\\varphi=\\dfrac{y}{x}$.<br>" +
    "• $r(-\\varphi)=r(\\varphi) \\Rightarrow$ đối xứng qua $Ox$;<br>" +
    "• $r(-\\varphi)=-r(\\varphi) \\Rightarrow$ đối xứng qua $Oy$;<br>" +
    "• $r(\\varphi+\\pi)=r(\\varphi) \\Rightarrow$ đối xứng qua gốc $O$.</li>" +
    "</ul>"
});

window.GT1_DATA.questions.push(
  /* ---------- Dạng 9: Câu 121 – Câu 137 (Dễ – Trung bình – Khá) ---------- */
  {
    id: 121,
    partId: 3,
    typeId: 9,
    typeName: "Dạng 9: Tính đơn điệu, cực trị và điểm uốn của hàm số",
    difficulty: "de",
    question: "Khảo sát tính đơn điệu của các hàm số:\na) $y=x^3+x$;\nb) $y=\\arctan x-x$.",
    solution: "a) $y'=3x^2+1>0$ ($\\forall x\\in\\mathbb{R}$) $\\Rightarrow$ hàm đồng biến trên $\\mathbb{R}$.\nb) $y'=\\frac{-x^2}{x^2+1}\\le 0$ ($\\forall x\\in\\mathbb{R}$, bằng $0$ chỉ tại $x=0$) $\\Rightarrow$ hàm nghịch biến trên $\\mathbb{R}$."
  },
  {
    id: 122,
    partId: 3,
    typeId: 9,
    typeName: "Dạng 9: Tính đơn điệu, cực trị và điểm uốn của hàm số",
    difficulty: "de",
    question: "Tìm cực trị của hàm số $y=x-3\\sqrt[3]{x^2}$.",
    solution: "$y'=1-\\frac{2}{\\sqrt[3]{x}}$. Các điểm tới hạn: $x=0$ (không có $y'$) và $x=8$ ($y'=0$).\nXét dấu $y'$: đạt cực đại tại $x=0$ ($y_{\\text{CĐ}}=0$), đạt cực tiểu tại $x=8$ ($y_{\\text{CT}}=-4$)."
  },
  {
    id: 123,
    partId: 3,
    typeId: 9,
    typeName: "Dạng 9: Tính đơn điệu, cực trị và điểm uốn của hàm số",
    difficulty: "de",
    question: "Tìm cực trị của các hàm phân thức:\na) $y=\\frac{2x}{x^2+2}$;\nb) $y=\\frac{2x}{x^2+1}$;\nc) $y=\\frac{3x^2+4x+4}{x^2+x+1}$.",
    solution: "a) Cực đại $y=\\frac{\\sqrt{2}}{2}$ tại $x=\\sqrt{2}$; cực tiểu $y=-\\frac{\\sqrt{2}}{2}$ tại $x=-\\sqrt{2}$.\nb) Cực đại $y=1$ tại $x=1$; cực tiểu $y=-1$ tại $x=-1$.\nc) $y'=\\frac{-x^2-2x}{(x^2+x+1)^2}=0 \\iff x=0$ hoặc $x=-2$. Cực tiểu $y=\\frac{8}{3}$ tại $x=-2$; cực đại $y=4$ tại $x=0$."
  },
  {
    id: 124,
    partId: 3,
    typeId: 9,
    typeName: "Dạng 9: Tính đơn điệu, cực trị và điểm uốn của hàm số",
    difficulty: "de",
    question: "Tìm cực trị của hàm số $y=x-\\ln(1+x)$.",
    solution: "TXĐ: $x>-1$. Ta có $y'=\\frac{x}{1+x}=0 \\iff x=0$.\nĐạt cực tiểu $y=0$ tại $x=0$."
  },
  {
    id: 125,
    partId: 3,
    typeId: 9,
    typeName: "Dạng 9: Tính đơn điệu, cực trị và điểm uốn của hàm số",
    difficulty: "trung-binh",
    question: "Tìm cực trị của hàm số $y=\\sqrt[3]{(1-x)(x-2)^2}$.",
    solution: "$y'=\\frac{4-3x}{3\\sqrt[3]{(1-x)^2(x-2)}}$. Các điểm tới hạn: $x=1$, $x=\\frac{4}{3}$, $x=2$.\nXét dấu $y'$: hàm giảm trên $(-\\infty,\\frac{4}{3})$, tăng trên $(\\frac{4}{3},2)$, giảm trên $(2,+\\infty)$.\nVậy đạt cực tiểu tại $x=\\frac{4}{3}$ ($y_{\\text{CT}}=-\\frac{\\sqrt[3]{4}}{3}$); đạt cực đại tại $x=2$ ($y_{\\text{CĐ}}=0$)."
  },
  {
    id: 126,
    partId: 3,
    typeId: 9,
    typeName: "Dạng 9: Tính đơn điệu, cực trị và điểm uốn của hàm số",
    difficulty: "trung-binh",
    question: "Tìm cực trị của hàm số $y=(x-2)^{2/3}(2x+1)$.",
    solution: "$y'=\\frac{2(5x-5)}{3\\sqrt[3]{x-2}}=0 \\iff x=1$ (các điểm tới hạn $x=1, x=2$).\nXét dấu $y'$: đạt cực đại tại $x=1$ ($y=3$), đạt cực tiểu tại $x=2$ ($y=0$)."
  },
  {
    id: 127,
    partId: 3,
    typeId: 9,
    typeName: "Dạng 9: Tính đơn điệu, cực trị và điểm uốn của hàm số",
    difficulty: "de",
    question: "Tìm cực trị của hàm số $y=\\sqrt[3]{1-x^3}$.",
    solution: "$y'=\\frac{-x^2}{\\sqrt[3]{(1-x^3)^2}}\\le 0$ ($\\forall x\\ne 1$). Hàm nghịch biến trên $\\mathbb{R}$, không có cực trị."
  },
  {
    id: 128,
    partId: 3,
    typeId: 9,
    typeName: "Dạng 9: Tính đơn điệu, cực trị và điểm uốn của hàm số",
    difficulty: "de",
    question: "Tìm cực trị của hàm số $y=\\frac{\\ln x}{x\\sqrt{x}}$.",
    solution: "TXĐ: $x>0$. $y'=\\frac{2-3\\ln x}{2x^{5/2}}=0 \\iff x=e^{2/3}$.\nĐạt cực đại $y=\\frac{2}{3e}$ tại $x=e^{2/3}$."
  },
  {
    id: 129,
    partId: 3,
    typeId: 9,
    typeName: "Dạng 9: Tính đơn điệu, cực trị và điểm uốn của hàm số",
    difficulty: "de",
    question: "Tìm cực trị của hàm số $y=x^2\\ln x$.",
    solution: "TXĐ: $x>0$. $y'=x(2\\ln x+1)=0 \\iff x=e^{-1/2}$.\nĐạt cực tiểu $y=-\\frac{1}{2e}$ tại $x=e^{-1/2}$."
  },
  {
    id: 130,
    partId: 3,
    typeId: 9,
    typeName: "Dạng 9: Tính đơn điệu, cực trị và điểm uốn của hàm số",
    difficulty: "trung-binh",
    question: "Tìm cực trị của hàm số $y=\\frac{x^2-2\\arctan(x^2)}{2}$.",
    solution: "$y'=x\\left(1-\\frac{2}{1+x^4}\\right)=\\frac{x(x^4-1)}{1+x^4}=0 \\iff x\\in\\{0,\\pm 1\\}$.\nCực đại tại $(0,0)$; cực tiểu tại $\\left(\\pm 1,\\frac{1}{2}-\\frac{\\pi}{4}\\right)$."
  },
  {
    id: 131,
    partId: 3,
    typeId: 9,
    typeName: "Dạng 9: Tính đơn điệu, cực trị và điểm uốn của hàm số",
    difficulty: "trung-binh",
    question: "Tìm cực trị của hàm số $y=x^2+2\\operatorname{arccot}(x^2)$.",
    solution: "$y'=2x\\left(1-\\frac{2}{1+x^4}\\right)=0 \\iff x\\in\\{0,\\pm 1\\}$.\nCực đại tại $(0,\\pi)$; cực tiểu tại $\\left(\\pm 1,1+\\frac{\\pi}{2}\\right)$."
  },
  {
    id: 132,
    partId: 3,
    typeId: 9,
    typeName: "Dạng 9: Tính đơn điệu, cực trị và điểm uốn của hàm số",
    difficulty: "trung-binh",
    question: "Tìm cực trị của hàm số $y=x^{2/3}+(x-2)^{2/3}$.",
    solution: "$y'=\\frac{2}{3}\\left(x^{-1/3}+(x-2)^{-1/3}\\right)=0 \\iff x=1$. Các điểm tới hạn: $x\\in\\{0,1,2\\}$.\nCực tiểu tại $x=0$ và $x=2$ ($y=\\sqrt[3]{4}$); cực đại tại $x=1$ ($y=2$)."
  },
  {
    id: 133,
    partId: 3,
    typeId: 9,
    typeName: "Dạng 9: Tính đơn điệu, cực trị và điểm uốn của hàm số",
    difficulty: "trung-binh",
    question: "Tìm cực trị địa phương và điểm uốn của hàm số $f(x)=\\frac{x}{x^2+1}$.",
    solution: "Cực tiểu tại $\\left(-1,-\\frac{1}{2}\\right)$, cực đại tại $\\left(1,\\frac{1}{2}\\right)$.\nĐiểm uốn tại $\\left(-\\sqrt{3},-\\frac{\\sqrt{3}}{4}\\right)$, $(0,0)$ và $\\left(\\sqrt{3},\\frac{\\sqrt{3}}{4}\\right)$."
  },
  {
    id: 134,
    partId: 3,
    typeId: 9,
    typeName: "Dạng 9: Tính đơn điệu, cực trị và điểm uốn của hàm số",
    difficulty: "trung-binh",
    question: "Tìm cực trị địa phương và điểm uốn của hàm số $f(x)=\\frac{1}{7}x^7+\\frac{1}{6}x^6-\\frac{1}{5}x^5-\\frac{1}{4}x^4$.",
    solution: "$f'(x)=x^3(x+1)^2(x-1)$; $f''(x)=x^2(x+1)(6x^2-x-3)$.\nCực đại tại $x=0$, cực tiểu tại $x=1$.\nĐiểm uốn tại $x=-1$ và $x=\\frac{1\\pm\\sqrt{73}}{12}$."
  },
  {
    id: 135,
    partId: 3,
    typeId: 9,
    typeName: "Dạng 9: Tính đơn điệu, cực trị và điểm uốn của hàm số",
    difficulty: "trung-binh",
    question: "Tìm giá trị lớn nhất trên $\\mathbb{R}$ của hàm số $f(x)=\\frac{1}{1+|x|}+\\frac{1}{1+|1-x|}$.",
    solution: "Xét trên $(-\\infty,0)$, $(0,1)$, $(1,+\\infty)$: hàm đồng biến trên $(-\\infty,0)$, đạt cực tiểu tại $x=\\frac{1}{2}$ trên $(0,1)$ và nghịch biến trên $(1,+\\infty)$.\nVậy $\\max_{x\\in\\mathbb{R}} f(x)=f(0)=f(1)=\\frac{3}{2}$."
  },
  {
    id: 136,
    partId: 3,
    typeId: 9,
    typeName: "Dạng 9: Tính đơn điệu, cực trị và điểm uốn của hàm số",
    difficulty: "kha",
    question: "Tìm cực trị địa phương của hàm số:\n$$f(x)=\\begin{cases} e^{-1/|x|}\\left(\\sqrt{2}+\\sin\\dfrac{1}{x}\\right) & (x\\ne 0), \\\\ 0 & (x=0). \\end{cases}$$",
    solution: "Tính đạo hàm với $x\\ne 0$ cho thấy $f'(x)\\ge 0$ với $x>0$ và $f'(x)\\le 0$ với $x<0$ (do $\\left|\\sin\\frac{1}{x}\\pm\\cos\\frac{1}{x}\\right|\\le\\sqrt{2}$).\nVậy hàm chỉ có cực tiểu duy nhất tại $x=0$ ($f(0)=0$)."
  },
  {
    id: 137,
    partId: 3,
    typeId: 9,
    typeName: "Dạng 9: Tính đơn điệu, cực trị và điểm uốn của hàm số",
    difficulty: "kha",
    question: "Cho $f(x)=\\begin{cases} x^4\\left(2+\\sin\\dfrac{1}{x}\\right) & (x\\ne 0), \\\\ 0 & (x=0). \\end{cases}$ Chứng minh $f$ khả vi trên $\\mathbb{R}$, đạt giá trị nhỏ nhất tuyệt đối tại $x=0$ nhưng không đơn điệu trên bất kỳ khoảng $(-\\delta,0)$ hay $(0,\\delta)$ nào.",
    solution: "$f(x)>f(0)=0$ ($\\forall x\\ne 0$) nên đạt GTNN tuyệt đối tại $x=0$, đồng thời $f'(0)=\\lim_{x\\to 0}x^3(2+\\sin\\frac{1}{x})=0$.\nVới $x\\ne 0$: $f'(x)=x^2\\left(8x+4x\\sin\\frac{1}{x}-\\cos\\frac{1}{x}\\right)$ đổi dấu vô hạn lần gần $0$ (tại $x=\\frac{1}{2n\\pi}$ âm, tại $x=\\frac{1}{(2n+1)\\pi}$ dương), nên $f$ không đơn điệu trên bất kỳ lân cận nào của $0$."
  },

  /* ---------- Dạng 10: Câu 138 – Câu 148 (Trung bình) ---------- */
  {
    id: 138,
    partId: 3,
    typeId: 10,
    typeName: "Dạng 10: Tiệm cận của đồ thị hàm số tường minh",
    difficulty: "trung-binh",
    question: "Tìm tất cả các đường tiệm cận của đồ thị hàm số $y=xe^{2/x}$.",
    solution: "TCĐ: $x=0$ (khi $x\\to 0^+$). Không có TCN. TCX: $y=x+2$ (khi $x\\to\\pm\\infty$)."
  },
  {
    id: 139,
    partId: 3,
    typeId: 10,
    typeName: "Dạng 10: Tiệm cận của đồ thị hàm số tường minh",
    difficulty: "trung-binh",
    question: "Tìm tiệm cận của đồ thị hàm số $y=\\sqrt[3]{1+x^3}$.",
    solution: "Không có TCĐ, TCN. TCX: $y=x$ (vì $\\lim_{x\\to\\pm\\infty}\\left(\\sqrt[3]{1+x^3}-x\\right)=0$)."
  },
  {
    id: 140,
    partId: 3,
    typeId: 10,
    typeName: "Dạng 10: Tiệm cận của đồ thị hàm số tường minh",
    difficulty: "trung-binh",
    question: "Tìm tiệm cận của đồ thị hàm số $y=\\ln(1+e^{-x})$.",
    solution: "Không có TCĐ. TCN: $y=0$ ($x\\to+\\infty$). TCX: $y=-x$ ($x\\to-\\infty$)."
  },
  {
    id: 141,
    partId: 3,
    typeId: 10,
    typeName: "Dạng 10: Tiệm cận của đồ thị hàm số tường minh",
    difficulty: "trung-binh",
    question: "Tìm tiệm cận của đồ thị hàm số $y=\\ln(1+e^{-2x})$.",
    solution: "Không có TCĐ. TCN: $y=0$ ($x\\to+\\infty$). TCX: $y=-2x$ ($x\\to-\\infty$)."
  },
  {
    id: 142,
    partId: 3,
    typeId: 10,
    typeName: "Dạng 10: Tiệm cận của đồ thị hàm số tường minh",
    difficulty: "trung-binh",
    question: "Tìm tiệm cận của đồ thị hàm số $y=\\frac{x^3\\operatorname{arccot} x}{1+x^2}$.",
    solution: "Không có TCĐ.\n• Khi $x\\to+\\infty$: $\\operatorname{arccot} x\\sim\\frac{1}{x} \\Rightarrow y\\to 1$, có TCN $y=1$.\n• Khi $x\\to-\\infty$: $\\operatorname{arccot} x=\\pi+\\frac{1}{x}+o\\left(\\frac{1}{x}\\right) \\Rightarrow a=\\pi$ và $b=\\lim_{x\\to-\\infty}(y-\\pi x)=1$, có TCX $y=\\pi x+1$."
  },
  {
    id: 143,
    partId: 3,
    typeId: 10,
    typeName: "Dạng 10: Tiệm cận của đồ thị hàm số tường minh",
    difficulty: "trung-binh",
    question: "Tìm tiệm cận của đồ thị hàm số $y=x^2 e^{-x}$.",
    solution: "Không có TCĐ, TCX. TCN: $y=0$ (khi $x\\to+\\infty$)."
  },
  {
    id: 144,
    partId: 3,
    typeId: 10,
    typeName: "Dạng 10: Tiệm cận của đồ thị hàm số tường minh",
    difficulty: "trung-binh",
    question: "Tìm tiệm cận của đồ thị hàm số $y=x^3 e^x$.",
    solution: "Không có TCĐ, TCX. TCN: $y=0$ (khi $x\\to-\\infty$)."
  },
  {
    id: 145,
    partId: 3,
    typeId: 10,
    typeName: "Dạng 10: Tiệm cận của đồ thị hàm số tường minh",
    difficulty: "trung-binh",
    question: "Tìm tiệm cận của đồ thị hàm số $y=x\\lg\\left(\\frac{1}{x}+10\\right)$.",
    solution: "TXĐ: $x\\in\\left(-\\infty,-\\frac{1}{10}\\right)\\cup(0,+\\infty)$. Viết $y=x\\left(1+\\lg\\left(1+\\frac{1}{10x}\\right)\\right)$.\nTCĐ: $x=-\\frac{1}{10}$ (khi $x\\to(-\\frac{1}{10})^-$). Không có TCN.\nTCX: $y=x+\\frac{1}{10\\ln 10}$ (khi $x\\to\\pm\\infty$)."
  },
  {
    id: 146,
    partId: 3,
    typeId: 10,
    typeName: "Dạng 10: Tiệm cận của đồ thị hàm số tường minh",
    difficulty: "trung-binh",
    question: "Tìm tiệm cận của đồ thị hàm số $y=\\frac{x-2}{\\sqrt{x^2+1}}$.",
    solution: "Không có TCĐ, TCX. TCN: $y=1$ (khi $x\\to+\\infty$) và $y=-1$ (khi $x\\to-\\infty$)."
  },
  {
    id: 147,
    partId: 3,
    typeId: 10,
    typeName: "Dạng 10: Tiệm cận của đồ thị hàm số tường minh",
    difficulty: "trung-binh",
    question: "Tìm tiệm cận của đồ thị hàm số $y=\\sqrt{\\frac{x^3}{x-a}}$ ($a>0$).",
    solution: "TXĐ: $x\\in(-\\infty,0]\\cup(a,+\\infty)$.\nTCĐ: $x=a$ (khi $x\\to a^+$).\nTCX: $y=x+\\frac{a}{2}$ (khi $x\\to+\\infty$) và $y=-x-\\frac{a}{2}$ (khi $x\\to-\\infty$)."
  },
  {
    id: 148,
    partId: 3,
    typeId: 10,
    typeName: "Dạng 10: Tiệm cận của đồ thị hàm số tường minh",
    difficulty: "trung-binh",
    question: "Tìm tiệm cận của đồ thị hàm số $y=x^2\\sin\\frac{1}{x}$.",
    solution: "Không có TCĐ, TCN. TCX: $y=x$ (vì $\\lim_{x\\to\\pm\\infty}x\\left(x\\sin\\frac{1}{x}-1\\right)=0$)."
  },

  /* ---------- Dạng 11: Câu 149 – Câu 162 (Trung bình – Khá) ---------- */
  {
    id: 149,
    partId: 3,
    typeId: 11,
    typeName: "Dạng 11: Tìm cực trị, tiệm cận và khảo sát hàm số tường minh",
    difficulty: "trung-binh",
    question: "Tìm cực trị và tiệm cận của hàm số $y=\\frac{\\ln x}{x}$.",
    solution: "TXĐ: $x>0$. Cực đại tại $x=e$ ($y=\\frac{1}{e}$).\nTCĐ: $x=0$; TCN: $y=0$ (khi $x\\to+\\infty$)."
  },
  {
    id: 150,
    partId: 3,
    typeId: 11,
    typeName: "Dạng 11: Tìm cực trị, tiệm cận và khảo sát hàm số tường minh",
    difficulty: "trung-binh",
    question: "Tìm cực trị và tiệm cận của hàm số $y=x+\\operatorname{arccot}(2x)$.",
    solution: "$y'=1-\\frac{2}{1+4x^2}=0 \\iff x=\\pm\\frac{1}{2}$. Cực đại tại $x=-\\frac{1}{2}$; cực tiểu tại $x=\\frac{1}{2}$.\nTCX: $y=x$ ($x\\to+\\infty$) và $y=x+\\pi$ ($x\\to-\\infty$)."
  },
  {
    id: 151,
    partId: 3,
    typeId: 11,
    typeName: "Dạng 11: Tìm cực trị, tiệm cận và khảo sát hàm số tường minh",
    difficulty: "trung-binh",
    question: "Tìm cực trị và tiệm cận của hàm số $y=e^x\\ln x$.",
    solution: "TXĐ: $x>0$. $y'=e^x\\left(\\ln x+\\frac{1}{x}\\right)=0$ có nghiệm duy nhất $x_0\\in(0,1)$ (điểm cực tiểu).\nTCĐ: $x=0$. Không có TCN, TCX."
  },
  {
    id: 152,
    partId: 3,
    typeId: 11,
    typeName: "Dạng 11: Tìm cực trị, tiệm cận và khảo sát hàm số tường minh",
    difficulty: "trung-binh",
    question: "Tìm cực trị và tiệm cận của hàm số $y=x-\\arctan(2x)$.",
    solution: "Cực đại $\\left(-\\frac{1}{2},-\\frac{1}{2}+\\frac{\\pi}{4}\\right)$, cực tiểu $\\left(\\frac{1}{2},\\frac{1}{2}-\\frac{\\pi}{4}\\right)$.\nTCX: $y=x-\\frac{\\pi}{2}$ ($x\\to+\\infty$) và $y=x+\\frac{\\pi}{2}$ ($x\\to-\\infty$)."
  },
  {
    id: 153,
    partId: 3,
    typeId: 11,
    typeName: "Dạng 11: Tìm cực trị, tiệm cận và khảo sát hàm số tường minh",
    difficulty: "kha",
    question: "Tìm cực trị và tiệm cận của hàm số $y=\\frac{x^{1+x}}{(1+x)^x}$ ($x>0$).",
    solution: "Viết $y=\\frac{x}{(1+1/x)^x}$. Đạo hàm logarit cho $y'>0$ trên $(0,+\\infty)$ nên hàm không có cực trị.\nKhi $x\\to+\\infty$: $a=\\lim\\frac{y}{x}=\\frac{1}{e}$, $b=\\lim_{x\\to+\\infty}\\left(\\frac{x}{(1+1/x)^x}-\\frac{x}{e}\\right)=\\frac{1}{2e} \\Rightarrow$ TCX: $y=\\frac{x}{e}+\\frac{1}{2e}$."
  },
  {
    id: 154,
    partId: 3,
    typeId: 11,
    typeName: "Dạng 11: Tìm cực trị, tiệm cận và khảo sát hàm số tường minh",
    difficulty: "trung-binh",
    question: "Khảo sát hàm số $y=\\frac{x^3}{x^2+1}$.",
    solution: "TXĐ: $\\mathbb{R}$. Hàm lẻ. $y'=\\frac{x^2(x^2+3)}{(x^2+1)^2}\\ge 0 \\Rightarrow$ đồng biến trên $\\mathbb{R}$, không có cực trị.\nTCX: $y=x$."
  },
  {
    id: 155,
    partId: 3,
    typeId: 11,
    typeName: "Dạng 11: Tìm cực trị, tiệm cận và khảo sát hàm số tường minh",
    difficulty: "trung-binh",
    question: "Khảo sát hàm số $y=e^{\\frac{1}{x}-x}$.",
    solution: "TXĐ: $\\mathbb{R}\\setminus\\{0\\}$. $y'=\\left(-\\frac{1}{x^2}-1\\right)e^{\\frac{1}{x}-x}<0 \\Rightarrow$ nghịch biến trên $(-\\infty,0)$ và $(0,+\\infty)$.\nTCĐ: $x=0$ (khi $x\\to 0^+$); TCN: $y=0$ (khi $x\\to+\\infty$)."
  },
  {
    id: 156,
    partId: 3,
    typeId: 11,
    typeName: "Dạng 11: Tìm cực trị, tiệm cận và khảo sát hàm số tường minh",
    difficulty: "kha",
    question: "Khảo sát hàm số $y=\\sqrt[3]{x^3-x^2-x+1}$.",
    solution: "Phân tích $y=\\sqrt[3]{(x-1)^2(x+1)}$.\nCực đại tại $x=-\\frac{1}{3}$ ($y=\\frac{2\\sqrt[3]{4}}{3}$); cực tiểu tại $x=1$ ($y=0$).\nTCX: $y=x-\\frac{1}{3}$."
  },
  {
    id: 157,
    partId: 3,
    typeId: 11,
    typeName: "Dạng 11: Tìm cực trị, tiệm cận và khảo sát hàm số tường minh",
    difficulty: "kha",
    question: "Khảo sát hàm số $y=\\frac{\\arctan x}{1+x^2}$.",
    solution: "TXĐ: $\\mathbb{R}$, hàm lẻ. TCN: $y=0$.\n$y'=\\frac{1-2x\\arctan x}{(1+x^2)^2}=0$ có 2 nghiệm đối xứng $\\pm\\alpha$ với $\\alpha\\approx 0{,}765$.\nCực đại tại $x=\\alpha$ ($y\\approx 0{,}412$), cực tiểu tại $x=-\\alpha$."
  },
  {
    id: 158,
    partId: 3,
    typeId: 11,
    typeName: "Dạng 11: Tìm cực trị, tiệm cận và khảo sát hàm số tường minh",
    difficulty: "trung-binh",
    question: "Khảo sát các hàm phân thức:\na) $y=\\frac{2-x^2}{1+x^4}$;\nb) $y=\\frac{x^4+8}{x^3+1}$;\nc) $y=\\frac{1}{x}+4x^2$.",
    solution: "a) Hàm chẵn, TCN $y=0$, không có TCĐ; cực đại tại $x=0$ ($y=2$), cực tiểu tại $x=\\pm\\sqrt{2+\\sqrt{5}}$.\nb) TCĐ $x=-1$, TCX $y=x$.\nc) TCĐ $x=0$, cực tiểu tại $x=\\frac{1}{2}$ ($y=3$)."
  },
  {
    id: 159,
    partId: 3,
    typeId: 11,
    typeName: "Dạng 11: Tìm cực trị, tiệm cận và khảo sát hàm số tường minh",
    difficulty: "kha",
    question: "Khảo sát hàm số $y=x\\left(1+\\frac{1}{x}\\right)^x$ ($x>0$) và tìm tiệm cận xiên khi $x\\to+\\infty$.",
    solution: "Hàm đồng biến trên $(0,+\\infty)$, không có cực trị.\nTính hệ số TCX: $a=\\lim_{x\\to+\\infty}\\left(1+\\frac{1}{x}\\right)^x=e$ và $b=\\lim_{x\\to+\\infty}x\\left(\\left(1+\\frac{1}{x}\\right)^x-e\\right)=-\\frac{e}{2}$.\nVậy TCX là $y=ex-\\frac{e}{2}$."
  },
  {
    id: 160,
    partId: 3,
    typeId: 11,
    typeName: "Dạng 11: Tìm cực trị, tiệm cận và khảo sát hàm số tường minh",
    difficulty: "kha",
    question: "Khảo sát hàm số $y=\\frac{e^{\\frac{1}{1-x^2}}}{1+x^2}$ và tìm các đường tiệm cận.",
    solution: "TXĐ: $\\mathbb{R}\\setminus\\{\\pm 1\\}$, hàm chẵn.\nTCĐ: $x=\\pm 1$ (một phía khi $x\\to 1^-$ và $x\\to(-1)^+$).\nTCN: $y=0$ (khi $x\\to\\pm\\infty$)."
  },
  {
    id: 161,
    partId: 3,
    typeId: 11,
    typeName: "Dạng 11: Tìm cực trị, tiệm cận và khảo sát hàm số tường minh",
    difficulty: "kha",
    question: "Khảo sát tính tuần hoàn, cực trị và hình dạng đồ thị các hàm số:\na) $y=\\sin^2 x$;\nb) $y=\\arcsin(\\cos x)$;\nc) $y=\\arccos(\\cos x)$;\nd) $y=\\arctan(\\tan x)$.",
    solution: "a) Tuần hoàn chu kỳ $T=\\pi$, $\\max=1$, $\\min=0$.\nb) Tuần hoàn chu kỳ $T=2\\pi$, đồ thị dạng sóng tam giác, $\\min=-\\frac{\\pi}{2}$, $\\max=\\frac{\\pi}{2}$.\nc) Tuần hoàn chu kỳ $T=2\\pi$, đồ thị dạng sóng tam giác, $\\min=0$, $\\max=\\pi$.\nd) Tuần hoàn chu kỳ $T=\\pi$, đồ thị dạng răng cưa gồm các đoạn $y=x-k\\pi$ trên $\\left(k\\pi-\\frac{\\pi}{2},k\\pi+\\frac{\\pi}{2}\\right)$."
  },
  {
    id: 162,
    partId: 3,
    typeId: 11,
    typeName: "Dạng 11: Tìm cực trị, tiệm cận và khảo sát hàm số tường minh",
    difficulty: "kha",
    question: "Tính gần đúng $\\sqrt[6]{2}$ với sai số nhỏ hơn $10^{-4}$ bằng phương pháp Newton.",
    solution: "Xét $f(x)=x^6-2$ trên $(1,2)$, chọn $x_1=1{,}5$, công thức lặp $x_{n+1}=x_n-\\frac{x_n^6-2}{6x_n^5}$.\nTính lần lượt: $x_2\\approx 1{,}2938$; $x_3\\approx 1{,}1701$; $x_4\\approx 1{,}1270$; $x_5\\approx 1{,}1225$; $x_6\\approx 1{,}12246$; $x_7\\approx 1{,}12246$.\nVậy $\\sqrt[6]{2}\\approx 1{,}1225$."
  },

  /* ---------- Dạng 12: Câu 163 – Câu 175 (Khá) ---------- */
  {
    id: 163,
    partId: 3,
    typeId: 12,
    typeName: "Dạng 12: Tiệm cận và khảo sát đường cong tham số, đường cong ẩn",
    difficulty: "kha",
    question: "Tìm tất cả các đường tiệm cận của đường cong tham số:\n$$\\begin{cases} x=\\dfrac{2t}{1-t^2} \\\\ y=\\dfrac{t^2}{1+t} \\end{cases}$$",
    solution: "• Khi $t\\to 1$: $x\\to\\infty, y\\to\\frac{1}{2} \\Rightarrow$ TCN $y=\\frac{1}{2}$.\n• Khi $t\\to\\pm\\infty$: $x\\to 0, y\\to\\infty \\Rightarrow$ TCĐ $x=0$.\n• Khi $t\\to -1$: $x\\to\\infty, y\\to\\infty$, tính $a=\\lim\\frac{y}{x}=-1$ và $b=\\lim(y+x)=-\\frac{3}{2} \\Rightarrow$ TCX $y=-x-\\frac{3}{2}$."
  },
  {
    id: 164,
    partId: 3,
    typeId: 12,
    typeName: "Dạng 12: Tiệm cận và khảo sát đường cong tham số, đường cong ẩn",
    difficulty: "kha",
    question: "Tìm tiệm cận của đường cong tham số:\n$$\\begin{cases} x=2t-t^2 \\\\ y=\\dfrac{2016t^2}{1-t^3} \\end{cases}$$",
    solution: "• Khi $t\\to 1$: $x\\to 1, y\\to\\infty \\Rightarrow$ TCĐ $x=1$.\n• Khi $t\\to\\pm\\infty$: $x\\to-\\infty, y\\to 0 \\Rightarrow$ TCN $y=0$.\nKhông có TCX."
  },
  {
    id: 165,
    partId: 3,
    typeId: 12,
    typeName: "Dạng 12: Tiệm cận và khảo sát đường cong tham số, đường cong ẩn",
    difficulty: "trung-binh",
    question: "Tìm tiệm cận của đường cong tham số:\n$$\\begin{cases} x=t \\\\ y=t+2\\arctan t \\end{cases}$$",
    solution: "Khử $t$ được $y=x+2\\arctan x$. Không có TCĐ, TCN.\nTCX: $y=x+\\pi$ (khi $x\\to+\\infty$) và $y=x-\\pi$ (khi $x\\to-\\infty$)."
  },
  {
    id: 166,
    partId: 3,
    typeId: 12,
    typeName: "Dạng 12: Tiệm cận và khảo sát đường cong tham số, đường cong ẩn",
    difficulty: "kha",
    question: "Khảo sát cực trị và tiệm cận của đường cong tham số:\n$$\\begin{cases} x=2t-t^2 \\\\ y=3t-t^3 \\end{cases}$$",
    solution: "$x'_t=2(1-t)=0 \\iff t=1$; $y'_t=3(1-t^2)=0 \\iff t=\\pm 1$.\nĐạt cực tiểu tại $M(-3,-2)$ (ứng với $t=-1$), cực đại tại $M(1,2)$ (ứng với $t=1$). Không có tiệm cận."
  },
  {
    id: 167,
    partId: 3,
    typeId: 12,
    typeName: "Dạng 12: Tiệm cận và khảo sát đường cong tham số, đường cong ẩn",
    difficulty: "kha",
    question: "Khảo sát cực trị và tiệm cận của đường cong tham số:\n$$\\begin{cases} x=\\dfrac{t^2}{1-t} \\\\ y=\\dfrac{t}{t^2-1} \\end{cases}$$",
    solution: "• $t\\to -1 \\Rightarrow$ TCĐ $x=\\frac{1}{2}$;\n• $t\\to\\pm\\infty \\Rightarrow$ TCN $y=0$;\n• $t\\to 1 \\Rightarrow$ TCX $y=-\\frac{1}{2}x-\\frac{3}{4}$.\nHàm không có cực trị."
  },
  {
    id: 168,
    partId: 3,
    typeId: 12,
    typeName: "Dạng 12: Tiệm cận và khảo sát đường cong tham số, đường cong ẩn",
    difficulty: "kha",
    question: "Khảo sát cực trị và tiệm cận của đường cong tham số:\n$$\\begin{cases} x=t+e^{-t} \\\\ y=2t+e^{-2t} \\end{cases}$$",
    solution: "$x'_t=1-e^{-t}=0 \\iff t=0$; $y'_t=2(1-e^{-2t})=0 \\iff t=0$. Đạt cực tiểu tại $M(1,1)$.\nTCX: $y=2x$ (khi $t\\to+\\infty$)."
  },
  {
    id: 169,
    partId: 3,
    typeId: 12,
    typeName: "Dạng 12: Tiệm cận và khảo sát đường cong tham số, đường cong ẩn",
    difficulty: "kha",
    question: "Khảo sát tính tuần hoàn và cực trị của đường cong Cardioid ($a>0$):\n$$\\begin{cases} x=2a\\cos t-a\\cos 2t \\\\ y=2a\\sin t-a\\sin 2t \\end{cases}$$",
    solution: "Tuần hoàn chu kỳ $T=2\\pi$.\n$x'_t=0 \\iff t\\in\\left\\{0,\\pi,\\pm\\frac{\\pi}{3}\\right\\}$; $y'_t=0 \\iff t\\in\\left\\{0,\\pi,\\pm\\frac{2\\pi}{3}\\right\\}$."
  },
  {
    id: 170,
    partId: 3,
    typeId: 12,
    typeName: "Dạng 12: Tiệm cận và khảo sát đường cong tham số, đường cong ẩn",
    difficulty: "kha",
    question: "Khảo sát đường cong tham số (cực trị và tiệm cận):\n$$\\begin{cases} x=te^t \\\\ y=te^{-t} \\end{cases}$$",
    solution: "$x'_t=(t+1)e^t=0 \\iff t=-1$; $y'_t=(1-t)e^{-t}=0 \\iff t=1$.\nTCN: $y=0$ ($t\\to+\\infty$); TCĐ: $x=0$ ($t\\to-\\infty$)."
  },
  {
    id: 171,
    partId: 3,
    typeId: 12,
    typeName: "Dạng 12: Tiệm cận và khảo sát đường cong tham số, đường cong ẩn",
    difficulty: "kha",
    question: "Khảo sát đường cong Astroid $x^{2/3}+y^{2/3}=a^{2/3}$ ($a>0$) bằng cách tham số hóa.",
    solution: "Tham số hóa $x=a\\cos^3 t$, $y=a\\sin^3 t$ ($t\\in[0,2\\pi]$). Không có tiệm cận. $y'_x=-\\tan t$.\nĐồ thị đối xứng qua $Ox, Oy$ và gốc $O$, có 4 điểm lùi tại $(\\pm a,0)$ và $(0,\\pm a)$."
  },
  {
    id: 172,
    partId: 3,
    typeId: 12,
    typeName: "Dạng 12: Tiệm cận và khảo sát đường cong tham số, đường cong ẩn",
    difficulty: "kha",
    question: "Khảo sát tính đối xứng, cực trị và tiệm cận của lá Descartes $x^3+y^3-3axy=0$ ($a>0$).",
    solution: "Đối xứng qua đường thẳng $y=x$. Đặt $y=tx$ suy ra $x=\\frac{3at}{1+t^3}$, $y=\\frac{3at^2}{1+t^3}$ ($t\\ne -1$).\nTCX: $y=-x-a$ (khi $t\\to -1$). Cực đại của $y$ đạt tại $t=\\sqrt[3]{2}$."
  },
  {
    id: 173,
    partId: 3,
    typeId: 12,
    typeName: "Dạng 12: Tiệm cận và khảo sát đường cong tham số, đường cong ẩn",
    difficulty: "kha",
    question: "Khảo sát đường cong ẩn $x^3+y^3=axy$ ($a>0$) (tính đối xứng, giao điểm với $y=x$ và tiệm cận xiên).",
    solution: "Tương tự Câu 172 (thay $a$ bằng $a/3$): đối xứng qua $y=x$, cắt $y=x$ tại $(0,0)$ và $\\left(\\frac{a}{2},\\frac{a}{2}\\right)$, TCX: $y=-x-\\frac{a}{3}$."
  },
  {
    id: 174,
    partId: 3,
    typeId: 12,
    typeName: "Dạng 12: Tiệm cận và khảo sát đường cong tham số, đường cong ẩn",
    difficulty: "kha",
    question: "Khảo sát đường cong Lemniscate $(x^2+y^2)^2=2a^2(x^2-y^2)$ ($a>0$) bằng cách chuyển sang tọa độ cực.",
    solution: "Chuyển sang tọa độ cực: $r^4=2a^2r^2\\cos 2\\varphi \\iff r^2=2a^2\\cos 2\\varphi$ ($\\cos 2\\varphi\\ge 0$).\nĐối xứng qua $Ox, Oy, O$; bán kính cực đại $r=\\sqrt{2}a$ tại $\\varphi=0,\\pi$."
  },
  {
    id: 175,
    partId: 3,
    typeId: 12,
    typeName: "Dạng 12: Tiệm cận và khảo sát đường cong tham số, đường cong ẩn",
    difficulty: "kha",
    question: "Khảo sát đường cong $(x^2+y^2)^2=2a^2xy$ ($a>0$) bằng cách chuyển sang tọa độ cực.",
    solution: "Chuyển sang tọa độ cực: $r^2=a^2\\sin 2\\varphi$ ($\\sin 2\\varphi\\ge 0$).\nGồm 2 cánh đối xứng qua $y=x$, bán kính cực đại $r=a$ tại $\\varphi=\\frac{\\pi}{4}$ và $\\varphi=\\frac{5\\pi}{4}$."
  },

  /* ---------- Dạng 13: Câu 176 – Câu 185 (Khá) ---------- */
  {
    id: 176,
    partId: 3,
    typeId: 13,
    typeName: "Dạng 13: Khảo sát đường cong trong hệ tọa độ cực",
    difficulty: "kha",
    question: "Khảo sát tính đối xứng và cực trị của đường cong $r=a+b\\cos\\varphi$ ($0<a\\le b$).",
    solution: "$r(-\\varphi)=r(\\varphi) \\Rightarrow$ đối xứng qua $Ox$.\nĐạt cực đại $r=a+b$ tại $\\varphi=0$, cực tiểu đại số $r=a-b$ tại $\\varphi=\\pi$."
  },
  {
    id: 177,
    partId: 3,
    typeId: 13,
    typeName: "Dạng 13: Khảo sát đường cong trong hệ tọa độ cực",
    difficulty: "kha",
    question: "Khảo sát đường cong hình tim (Cardioid) $r=a(1-\\cos\\varphi)$ ($a>0$).",
    solution: "Đối xứng qua $Ox$. $r=0$ tại $\\varphi=0$; cực đại $r=2a$ tại $\\varphi=\\pi$. Đồ thị có dạng hình tim."
  },
  {
    id: 178,
    partId: 3,
    typeId: 13,
    typeName: "Dạng 13: Khảo sát đường cong trong hệ tọa độ cực",
    difficulty: "kha",
    question: "Khảo sát đường cong $r=\\frac{a}{\\sqrt{\\cos 3\\varphi}}$ ($a>0$).",
    solution: "Điều kiện $\\cos 3\\varphi>0 \\Rightarrow$ gồm $3$ nhánh đối xứng quay góc $\\frac{2\\pi}{3}$, đỉnh gần gốc nhất tại $\\varphi=0, \\frac{2\\pi}{3}, \\frac{4\\pi}{3}$ ($r=a$)."
  },
  {
    id: 179,
    partId: 3,
    typeId: 13,
    typeName: "Dạng 13: Khảo sát đường cong trong hệ tọa độ cực",
    difficulty: "trung-binh",
    question: "Khảo sát đường xoắn ốc Archimedes $r=\\varphi$ ($\\varphi\\ge 0$).",
    solution: "$r$ tăng tuyến tính theo $\\varphi\\ge 0$: đường xoắn ốc Archimedes xoắn đều ra ngoài từ gốc $O$."
  },
  {
    id: 180,
    partId: 3,
    typeId: 13,
    typeName: "Dạng 13: Khảo sát đường cong trong hệ tọa độ cực",
    difficulty: "trung-binh",
    question: "Khảo sát đường xoắn ốc $r=\\sqrt{\\frac{\\pi}{\\varphi}}$ ($\\varphi>0$).",
    solution: "Khi $\\varphi\\to 0^+$ thì $r\\to+\\infty$; khi $\\varphi\\to+\\infty$ thì $r\\to 0^+$: đường xoắn ốc xoắn dần vào gốc $O$."
  },
  {
    id: 181,
    partId: 3,
    typeId: 13,
    typeName: "Dạng 13: Khảo sát đường cong trong hệ tọa độ cực",
    difficulty: "trung-binh",
    question: "Khảo sát đường xoắn ốc logarit $r=2^{\\frac{\\varphi}{2\\pi}}$ ($\\varphi\\in\\mathbb{R}$).",
    solution: "$r$ tăng theo hàm mũ khi $\\varphi$ tăng: đường xoắn ốc logarit xoắn mở rộng ra ngoài (khi $\\varphi\\to-\\infty$ thì $r\\to 0^+$)."
  },
  {
    id: 182,
    partId: 3,
    typeId: 13,
    typeName: "Dạng 13: Khảo sát đường cong trong hệ tọa độ cực",
    difficulty: "kha",
    question: "Khảo sát đường cong hình hoa hai cánh $r^2=2a^2\\cos 2\\varphi$ ($a>0$).",
    solution: "Tương tự Câu 174: đường Lemniscate hình số $\\infty$ đối xứng qua $Ox, Oy$ và gốc $O$, bán kính cực đại $r=\\sqrt{2}a$ tại $\\varphi=0,\\pi$."
  },
  {
    id: 183,
    partId: 3,
    typeId: 13,
    typeName: "Dạng 13: Khảo sát đường cong trong hệ tọa độ cực",
    difficulty: "kha",
    question: "Chứng minh nếu $f(x)$ xác định trên $[0,+\\infty)$ bị chặn, khả vi cấp hai và $f''(x)\\ge 0$ ($\\forall x\\ge 0$) thì $f(x)$ là hàm giảm.",
    solution: "Giả sử phản chứng $\\exists c>0$ sao cho $f'(c)>0$. Vì $f''\\ge 0$ nên $f'$ tăng, suy ra $f'(u)\\ge f'(c)>0$ ($\\forall u\\ge c$).\nTheo định lý Lagrange: $f(x)=f(c)+(x-c)f'(u)\\ge f(c)+(x-c)f'(c)\\to+\\infty$ khi $x\\to+\\infty$, mâu thuẫn tính bị chặn. Vậy $f'(x)\\le 0$, tức $f$ giảm."
  },
  {
    id: 184,
    partId: 3,
    typeId: 13,
    typeName: "Dạng 13: Khảo sát đường cong trong hệ tọa độ cực",
    difficulty: "trung-binh",
    question: "Chứng minh nếu $f:(a,b)\\to\\mathbb{R}$ đạt cực đại tại $c\\in(a,b)$ và tồn tại $f'_-(c), f'_+(c)$ thì $f'_-(c)\\ge 0$ và $f'_+(c)\\le 0$.",
    solution: "Vì $f(x)-f(c)\\le 0$ ($\\forall x\\in(a,b)$):\n• Với $x<c$: $\\frac{f(x)-f(c)}{x-c}\\ge 0 \\Rightarrow f'_-(c)\\ge 0$;\n• Với $x>c$: $\\frac{f(x)-f(c)}{x-c}\\le 0 \\Rightarrow f'_+(c)\\le 0$."
  },
  {
    id: 185,
    partId: 3,
    typeId: 13,
    typeName: "Dạng 13: Khảo sát đường cong trong hệ tọa độ cực",
    difficulty: "kha",
    question: "Chứng minh trong mọi tam giác $ABC$, ta có $\\sin A+\\sin B+\\sin C\\le\\frac{3\\sqrt{3}}{2}$ bằng bất đẳng thức Jensen.",
    solution: "Xét $f(x)=-\\sin x$ trên $(0,\\pi)$ có $f''(x)=\\sin x>0 \\Rightarrow f$ lồi.\nTheo BĐT Jensen: $-\\sin\\frac{A+B+C}{3}\\le\\frac{-(\\sin A+\\sin B+\\sin C)}{3} \\Rightarrow \\sin A+\\sin B+\\sin C\\le 3\\sin 60^\\circ=\\frac{3\\sqrt{3}}{2}$."
  }
);
