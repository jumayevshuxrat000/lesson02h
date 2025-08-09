  const wrap1 = document.querySelector('.mashq1');
    let html1 = '<ul class="number-list">';
    for (let i = 1; i <= 10; i++) {
      html1 += `
        <li class="number-list__item">
          <span class="number-badge">${i}</span>
          <span class="number-item__label">Raqam ${i}</span>
        </li>
      `;
    }
    html1 += '</ul>';
    wrap1.innerHTML = html1;
    const wrap2 = document.querySelector('.mashq2');
    let html2 = '<ul class="number-list">';
    for (let i = 1; i <= 10; i++) {
      html2 += `
        <li class="number-list__item">
          <span class="number-badge">${i}</span>
          <span class="number-item__label">Raqam ${i}</span>
        </li>
      `;
    }
    html2 += '</ul>';
    wrap2.innerHTML = html2;

    const items2 = wrap2.querySelectorAll('.number-list__item');
    items2.forEach(li => {
      const num = parseInt(li.querySelector('.number-badge').textContent);
      if (num % 2 === 0) {
        li.classList.add('even');
      } else {
        li.classList.add('odd');
      }
    });
     const wrap3 = document.querySelector('.mashq3');
    const names = ["Ali", "Vali", "Sami", "Jasur", "Aziza", "Kamola"];
    names.forEach(name => {
      const p = document.createElement('p');
      p.textContent = name;
      wrap3.prepend(p); 
    });