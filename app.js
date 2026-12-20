// APP PLAc ANOS INICIAIS (v5.0) — GERENCIADOR DE ABAS E SÍNTESE DE VOZ

function switchTab(tab) {
  const kidsSection = document.getElementById('section-kids');
  const teacherSection = document.getElementById('section-teacher');
  const seqSection = document.getElementById('section-seq');

  const btnKids = document.getElementById('btn-tab-kids');
  const btnTeacher = document.getElementById('btn-tab-teacher');
  const btnSeq = document.getElementById('btn-tab-seq');

  kidsSection.classList.remove('active');
  teacherSection.classList.remove('active');
  seqSection.classList.remove('active');

  btnKids.classList.remove('active');
  btnTeacher.classList.remove('active');
  btnSeq.classList.remove('active');

  if (tab === 'kids') {
    kidsSection.classList.add('active');
    btnKids.classList.add('active');
  } else if (tab === 'teacher') {
    teacherSection.classList.add('active');
    btnTeacher.classList.add('active');
  } else if (tab === 'seq') {
    seqSection.classList.add('active');
    btnSeq.classList.add('active');
  }
}

function playAudio(text) {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'pt-BR';
    utterance.rate = 0.9;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
  } else {
    alert('🔊 Áudio em Português (pt-BR): ' + text);
  }
}
