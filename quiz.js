(() => {
const NUMBER = '201274183333';
const Q = ['اسمك إيه؟', 'عندك كام سنة؟', 'شغال إيه أو بتدرس إيه؟', 'احكيلنا عن نفسك',
  'نفسك تبقى إيه؟', 'نفسك تعمل إيه؟', 'بتحب تعمل إيه في وقت فراغك؟',
  'إيه لونك المفضل؟', 'إيه أكتر حاجة بتبسطك؟', 'جملة بتحبها أو بتعبر عنك'];
const form = document.createElement('form');
for (const q of Q) {
  const label = document.createElement('label');
  const input = document.createElement('textarea');
  input.rows = 2;
  input.required = true;
  label.append(q, input);
  form.append(label);
}
const note = document.createElement('p');
note.textContent = 'إجاباتك هتتبعتلنا على واتساب. لما يفتح، دوس إرسال.';
const send = document.createElement('button');
send.className = 'btn';
send.textContent = 'ابعت إجاباتك';
form.append(note, send);
form.onsubmit = e => {
  e.preventDefault();
  const answers = [...form.querySelectorAll('textarea')].map((t, i) => `${Q[i]}\n${t.value.trim()}`);
  location.href = `https://wa.me/${NUMBER}?text=${encodeURIComponent(answers.join('\n\n'))}`;
};
document.getElementById('quizBox').replaceChildren(form);
})();
