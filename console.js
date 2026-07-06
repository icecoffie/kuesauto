(function () {
  function fillCurrentSection() {
    const radioWrappers = Array.from(document.querySelectorAll('.q-radio'));
    const groups = {};

    radioWrappers.forEach(wrap => {
      const input = wrap.querySelector('input[type="radio"]');
      const key = input ? (input.name || 'group_' + Math.random()) : 'group_' + Math.random();
      if (!groups[key]) groups[key] = [];
      groups[key].push(wrap);
    });

    let count = 0;
    Object.values(groups).forEach(group => {
      const last = group[group.length - 1];
      last.click();
      count++;
    });
    return count;
  }

  function findNextButton() {
    const buttons = Array.from(document.querySelectorAll('button, .q-btn'));
    return buttons.find(b => {
      const txt = b.innerText.trim().toLowerCase();
      return txt.includes('selanjutnya') || txt.includes('lanjut') || txt.includes('next');
    });
  }

  function findSubmitButton() {
    const buttons = Array.from(document.querySelectorAll('button, .q-btn'));
    return buttons.find(b => {
      const txt = b.innerText.trim().toLowerCase();
      return txt.includes('simpan') || txt.includes('submit') || txt.includes('selesai') || txt.includes('kirim');
    });
  }

  let round = 0;
  const maxRounds = 20; // safety limit biar ga infinite loop

  function step() {
    round++;
    if (round > maxRounds) {
      console.log('Berhenti: sudah mencapai batas maksimal percobaan.');
      return;
    }

    const filled = fillCurrentSection();
    console.log(`Round ${round}: mengisi ${filled} pertanyaan.`);

    setTimeout(() => {
      const nextBtn = findNextButton();
      const submitBtn = findSubmitButton();

      if (nextBtn) {
        nextBtn.click();
        console.log('Klik "Selanjutnya", lanjut ke section berikutnya...');
        setTimeout(step, 1000); // tunggu section baru render
      } else if (submitBtn) {
        console.log('%cSEMUA SECTION SUDAH TERISI. Tombol submit ditemukan tapi TIDAK diklik otomatis — cek dulu semua jawaban, lalu klik submit manual.', 'color: green; font-weight: bold;');
      } else {
        console.log('Tidak ketemu tombol "Selanjutnya" atau "Submit". Cek manual ya.');
      }
    }, 500);
  }

  step();
})();
