(() => {
const NUMBER = '201274183333';
const Q = ['اسمك إيه؟', 'عندك كام سنة؟', 'شغال إيه أو بتدرس إيه؟', 'احكيلنا عن نفسك',
  'نفسك تبقى إيه؟', 'نفسك تعمل إيه؟', 'بتحب تعمل إيه في وقت فراغك؟',
  'إيه لونك المفضل؟', 'إيه أكتر حاجة بتبسطك؟', 'جملة بتحبها أو بتعبر عنك'];
const EN = ['What is your name?', 'How old are you?', 'What do you do or study?', 'Tell us about yourself',
  'What do you wish to be?', 'What do you wish to do?', 'What do you like to do in your free time?',
  'What is your favourite colour?', 'What makes you happiest?', 'A quote you love or that describes you'];
const texts = [];
const form = document.createElement('form');
for (const [n, q] of Q.entries()) {
  const label = document.createElement('label');
  const input = document.createElement('textarea');
  input.rows = 2;
  input.required = true;
  const title = document.createElement('span');
  texts.push([title, q, EN[n]]);
  label.append(title, input);
  form.append(label);
}
const note = document.createElement('p');
texts.push([note, 'إجاباتك هتتبعتلنا على واتساب. لما يفتح، دوس إرسال.', 'Your answers will be sent to us on WhatsApp. When it opens, press send.']);
const send = document.createElement('button');
send.className = 'btn';
texts.push([send, 'ابعت إجاباتك', 'Send your answers']);
form.append(note, send);
form.onsubmit = e => {
  e.preventDefault();
  const answers = [...form.querySelectorAll('textarea')].map((t, i) => `${Q[i]}\n${t.value.trim()}`);
  location.href = `https://wa.me/${NUMBER}?text=${encodeURIComponent(answers.join('\n\n'))}`;
};
document.getElementById('quizBox').replaceChildren(form);
// زرار اللغة بيعرض "English" والموقع بالعربي
const langLabel = document.getElementById('langLabel');
const translate = () => {
  const en = !/english/i.test(langLabel.textContent);
  for (const [node, ar, english] of texts) node.textContent = en ? english : ar;
};
new MutationObserver(translate).observe(langLabel, { childList: true, characterData: true, subtree: true });
translate();
})();
